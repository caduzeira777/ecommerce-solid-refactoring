import { IPedidoRepository } from '../interfaces/IPedidoRepository';
import { Pedido } from '../entities/Pedido';

export class PedidoRepositoryMySQL implements IPedidoRepository {
  private database: Map<number, Pedido> = new Map();

  salvar(pedido: Pedido): void {
    console.log(`💾 [MySQL] Salvando pedido #${pedido.id}`);
    this.database.set(pedido.id, pedido);
    console.log('   ✅ Pedido salvo com sucesso!');
  }

  atualizar(pedido: Pedido): void {
    console.log(`💾 [MySQL] Atualizando pedido #${pedido.id}`);
    this.database.set(pedido.id, pedido);
  }

  deletar(id: number): void {
    console.log(`💾 [MySQL] Deletando pedido #${id}`);
    this.database.delete(id);
  }

  buscarPorId(id: number): Pedido | null {
    console.log(`💾 [MySQL] Buscando pedido #${id}`);
    return this.database.get(id) || null;
  }

  buscarTodos(): Pedido[] {
    console.log('💾 [MySQL] Buscando todos os pedidos');
    return Array.from(this.database.values());
  }

  buscarPorCliente(clienteId: number): Pedido[] {
    console.log(`💾 [MySQL] Buscando pedidos do cliente #${clienteId}`);
    return Array.from(this.database.values())
      .filter(p => p.cliente.id === clienteId);
  }
}
