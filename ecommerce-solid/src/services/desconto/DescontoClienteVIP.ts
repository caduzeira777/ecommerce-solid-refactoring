import { IDesconto } from '../../interfaces/IDesconto';
import { Pedido } from '../../entities/Pedido';

export class DescontoClienteVIP implements IDesconto {
  private readonly PERCENTUAL = 0.15; // 15% para VIP

  calcularDesconto(pedido: Pedido): number {
    if (this.isAplicavel(pedido)) {
      return pedido.valorTotal * this.PERCENTUAL;
    }
    return 0;
  }

  getDescricao(): string {
    return 'Desconto Cliente VIP - 15% OFF';
  }

  isAplicavel(pedido: Pedido): boolean {
    return pedido.cliente?.vip === true;
  }
}
