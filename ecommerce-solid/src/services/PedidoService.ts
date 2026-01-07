import { Pedido } from '../entities/Pedido';
import { Cliente } from '../entities/Cliente';
import { ItemPedido } from '../entities/ItemPedido';
import { IPedidoRepository } from '../interfaces/IPedidoRepository';
import { INotificador } from '../interfaces/INotificador';
import { ICalculadoraFrete } from '../interfaces/ICalculadoraFrete';
import { IDesconto } from '../interfaces/IDesconto';
import { IPagamento } from '../interfaces/IPagamento';
import { IEntregavel } from '../interfaces/IEntregavel';

/**
 * ✅ DIP: PedidoService depende apenas de abstrações (interfaces)
 * ✅ SRP: Apenas orquestra as operações do pedido
 */
export class PedidoService {
  constructor(
    private pedidoRepository: IPedidoRepository,
    private notificadores: INotificador[],
    private calculadoraFrete: ICalculadoraFrete
  ) {}

  criarPedido(cliente: Cliente, itens: ItemPedido[], cepDestino: string): Pedido {
    const pedidoId = Date.now();
    const pedido = new Pedido(pedidoId, cliente);
    
    let freteTotal = 0;
    
    for (const item of itens) {
      pedido.adicionarItem(item);
      
      // ✅ LSP: Verificamos a interface, não a classe concreta
      if (this.isEntregavel(item.produto)) {
        const produtoEntregavel = item.produto as unknown as IEntregavel;
        produtoEntregavel.setEnderecoEntrega(cepDestino);
        freteTotal += this.calculadoraFrete.calcularFrete(produtoEntregavel, cepDestino) 
                      * item.quantidade;
      }
    }
    
    pedido.valorFrete = freteTotal;
    
    return pedido;
  }

  private isEntregavel(obj: any): obj is IEntregavel {
    return 'peso' in obj && 'altura' in obj && 'setEnderecoEntrega' in obj;
  }

  aplicarDesconto(pedido: Pedido, desconto: IDesconto): void {
    if (desconto.isAplicavel(pedido)) {
      const valorDesconto = desconto.calcularDesconto(pedido);
      pedido.valorDesconto = valorDesconto;
      console.log(`🏷️ Desconto aplicado: ${desconto.getDescricao()}`);
      console.log(`   Valor: R$ ${valorDesconto.toFixed(2)}`);
    } else {
      console.log(`❌ Desconto não aplicável: ${desconto.getDescricao()}`);
    }
  }

  finalizarPedido(pedido: Pedido, metodoPagamento: IPagamento): void {
    console.log('\n========================================');
    console.log(`🛒 FINALIZANDO PEDIDO #${pedido.id}`);
    console.log('========================================');
    
    const valorFinal = pedido.getValorFinal();
    const pagamentoAprovado = metodoPagamento.processarPagamento(pedido, valorFinal);
    
    if (pagamentoAprovado) {
      pedido.status = 'PAGO';
      
      this.pedidoRepository.salvar(pedido);
      
      for (const notificador of this.notificadores) {
        notificador.enviarConfirmacaoPedido(pedido);
      }
      
      this.exibirResumoPedido(pedido);
      
    } else {
      pedido.status = 'PAGAMENTO_RECUSADO';
      console.log('\n❌ Pedido não finalizado - Pagamento recusado!');
    }
  }

  atualizarStatus(pedido: Pedido, novoStatus: string): void {
    pedido.status = novoStatus;
    this.pedidoRepository.atualizar(pedido);
    
    for (const notificador of this.notificadores) {
      notificador.enviarAtualizacaoStatus(pedido, novoStatus);
    }
  }

  adicionarRastreio(pedido: Pedido, codigoRastreio: string): void {
    pedido.status = 'ENVIADO';
    this.pedidoRepository.atualizar(pedido);
    
    for (const notificador of this.notificadores) {
      notificador.enviarCodigoRastreio(pedido, codigoRastreio);
    }
  }

  private exibirResumoPedido(pedido: Pedido): void {
    console.log('\n┌────────────────────────────────────────┐');
    console.log('│         📋 RESUMO DO PEDIDO            │');
    console.log('├────────────────────────────────────────┤');
    console.log(`│ Pedido: #${pedido.id}`);
    console.log(`│ Cliente: ${pedido.cliente.nome}`);
    console.log(`│ Status: ${pedido.status}`);
    console.log('├────────────────────────────────────────┤');
    console.log('│ Itens:');
    for (const item of pedido.itens) {
      console.log(`│   - ${item.produto.nome} (x${item.quantidade}): R$ ${item.getSubtotal().toFixed(2)}`);
    }
    console.log('├────────────────────────────────────────┤');
    console.log(`│ Subtotal:    R$ ${pedido.valorTotal.toFixed(2).padStart(10)}`);
    console.log(`│ Desconto:   -R$ ${pedido.valorDesconto.toFixed(2).padStart(10)}`);
    console.log(`│ Frete:      +R$ ${pedido.valorFrete.toFixed(2).padStart(10)}`);
    console.log('├────────────────────────────────────────┤');
    console.log(`│ 💰 TOTAL:    R$ ${pedido.getValorFinal().toFixed(2).padStart(10)}`);
    console.log('└────────────────────────────────────────┘');
  }
}
