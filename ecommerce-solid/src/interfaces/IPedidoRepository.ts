import { Pedido } from '../entities/Pedido';

/**
 * ✅ DIP: Abstração para persistência de pedidos
 */
export interface IPedidoRepository {
  salvar(pedido: Pedido): void;
  atualizar(pedido: Pedido): void;
  deletar(id: number): void;
  buscarPorId(id: number): Pedido | null;
  buscarTodos(): Pedido[];
  buscarPorCliente(clienteId: number): Pedido[];
}
