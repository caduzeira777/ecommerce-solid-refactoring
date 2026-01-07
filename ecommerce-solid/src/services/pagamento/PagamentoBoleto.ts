import { IPagamento } from '../../interfaces/IPagamento';
import { Pedido } from '../../entities/Pedido';

export class PagamentoBoleto implements IPagamento {
  private codigoBarras?: string;

  processarPagamento(pedido: Pedido, valor: number): boolean {
    console.log('📄 Gerando Boleto Bancário...');
    this.codigoBarras = this.gerarCodigoBarras(pedido.id);
    console.log(`   Valor: R$ ${valor.toFixed(2)}`);
    console.log(`   Código de barras: ${this.codigoBarras}`);
    console.log('   ⏳ Aguardando pagamento (vence em 3 dias)');
    return true;
  }

  private gerarCodigoBarras(pedidoId: number): string {
    return `23793.38128 60000.000003 00000.000404 1 ${pedidoId}`;
  }

  getNomePagamento(): string {
    return 'Boleto Bancário';
  }

  estornar(transacaoId: string): boolean {
    console.log(`📄 Boleto cancelado: ${transacaoId}`);
    return true;
  }

  getCodigoBarras(): string | undefined {
    return this.codigoBarras;
  }
}
