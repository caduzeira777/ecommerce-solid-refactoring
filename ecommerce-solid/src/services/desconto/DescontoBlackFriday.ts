import { IDesconto } from '../../interfaces/IDesconto';
import { Pedido } from '../../entities/Pedido';

export class DescontoBlackFriday implements IDesconto {
  private readonly PERCENTUAL = 0.25; // 25% de desconto

  calcularDesconto(pedido: Pedido): number {
    if (this.isAplicavel(pedido)) {
      return pedido.valorTotal * this.PERCENTUAL;
    }
    return 0;
  }

  getDescricao(): string {
    return 'Black Friday - 25% OFF';
  }

  isAplicavel(pedido: Pedido): boolean {
    const agora = new Date();
    // Black Friday: última sexta de novembro
    return agora.getMonth() === 10 && // Novembro (0-indexed)
           agora.getDate() >= 20 && 
           agora.getDate() <= 30;
  }
}
