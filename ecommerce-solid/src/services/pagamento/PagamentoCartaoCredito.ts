import { IPagamento } from '../../interfaces/IPagamento';
import { Pedido } from '../../entities/Pedido';

export class PagamentoCartaoCredito implements IPagamento {
  constructor(
    private numeroCartao: string,
    private cvv: string,
    private validade: string
  ) {}

  processarPagamento(pedido: Pedido, valor: number): boolean {
    console.log('💳 Processando pagamento via Cartão de Crédito...');
    console.log(`   Valor: R$ ${valor.toFixed(2)}`);
    console.log(`   Cartão: **** **** **** ${this.numeroCartao.slice(-4)}`);
    
    if (this.validarCartao()) {
      console.log('   ✅ Pagamento aprovado!');
      return true;
    }
    
    console.log('   ❌ Pagamento recusado!');
    return false;
  }

  private validarCartao(): boolean {
    return this.numeroCartao.length === 16 && this.cvv.length === 3;
  }

  getNomePagamento(): string {
    return 'Cartão de Crédito';
  }

  estornar(transacaoId: string): boolean {
    console.log(`💳 Estornando transação: ${transacaoId}`);
    return true;
  }
}
