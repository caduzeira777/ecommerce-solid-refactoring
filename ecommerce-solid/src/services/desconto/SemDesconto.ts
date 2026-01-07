import { IDesconto } from '../../interfaces/IDesconto';
import { Pedido } from '../../entities/Pedido';

// Null Object Pattern - evita verificações de null
export class SemDesconto implements IDesconto {
  calcularDesconto(pedido: Pedido): number {
    return 0;
  }

  getDescricao(): string {
    return 'Sem desconto aplicado';
  }

  isAplicavel(pedido: Pedido): boolean {
    return true;
  }
}
