import { IPagamento } from '../../interfaces/IPagamento';
import { Pedido } from '../../entities/Pedido';

export class PagamentoPix implements IPagamento {
  private qrCode?: string;

  constructor(private chavePix: string) {}

  processarPagamento(pedido: Pedido, valor: number): boolean {
    console.log('📱 Gerando PIX...');
    this.qrCode = this.gerarQRCode(pedido.id, valor);
    console.log(`   Valor: R$ ${valor.toFixed(2)}`);
    console.log(`   Chave: ${this.chavePix}`);
    console.log(`   QR Code: ${this.qrCode}`);
    console.log('   ✅ PIX gerado com sucesso!');
    return true;
  }

  private gerarQRCode(pedidoId: number, valor: number): string {
    const uuid = Math.random().toString(36).substring(2, 15);
    return `00020126580014br.gov.bcb.pix0136${uuid}`;
  }

  getNomePagamento(): string {
    return 'PIX';
  }

  estornar(transacaoId: string): boolean {
    console.log(`📱 Devolvendo PIX: ${transacaoId}`);
    return true;
  }

  getQrCode(): string | undefined {
    return this.qrCode;
  }
}
