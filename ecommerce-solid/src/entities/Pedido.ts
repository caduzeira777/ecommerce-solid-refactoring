import { Cliente } from './Cliente';
import { ItemPedido } from './ItemPedido';

/**
 * ✅ SRP: A classe Pedido é responsável apenas por manter os dados do pedido
 */
export class Pedido {
  public itens: ItemPedido[] = [];
  public status: string = 'AGUARDANDO_PAGAMENTO';
  public valorTotal: number = 0;
  public valorFrete: number = 0;
  public valorDesconto: number = 0;
  public dataCriacao: Date;

  constructor(
    public id: number,
    public cliente: Cliente
  ) {
    this.dataCriacao = new Date();
  }

  adicionarItem(item: ItemPedido): void {
    this.itens.push(item);
    this.calcularTotal();
  }

  private calcularTotal(): void {
    this.valorTotal = this.itens.reduce((acc, item) => acc + item.getSubtotal(), 0);
  }

  getValorFinal(): number {
    return this.valorTotal + this.valorFrete - this.valorDesconto;
  }
}
