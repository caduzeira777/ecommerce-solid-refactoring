import { IDesconto } from '../../interfaces/IDesconto';
import { Pedido } from '../../entities/Pedido';

export class DescontoCupom implements IDesconto {
  constructor(
    private codigo: string,
    private percentual: number,
    private valorMinimo: number
  ) {}

  calcularDesconto(pedido: Pedido): number {
    if (this.isAplicavel(pedido)) {
      return pedido.valorTotal * this.percentual;
    }
    return 0;
  }

  getDescricao(): string {
    return `Cupom ${this.codigo} - ${this.percentual * 100}% OFF`;
  }

  isAplicavel(pedido: Pedido): boolean {
    return pedido.valorTotal >= this.valorMinimo;
  }

  getCodigo(): string {
    return this.codigo;
  }
}
