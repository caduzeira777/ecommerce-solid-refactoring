import { IPedidoRepository } from '../interfaces/IPedidoRepository';
import { Pedido } from '../entities/Pedido';

export class PedidoRepositoryMongoDB implements IPedidoRepository {
  private collection: Map<number, Pedido> = new Map();

  salvar(pedido: Pedido): void {
    console.log(`🍃 [MongoDB] Inserindo documento do pedido #${pedido.id}`);
    this.collection.set(pedido.id, pedido);
    console.log('   ✅ Documento inserido!');
  }

  atualizar(pedido: Pedido): void {
    console.log(`🍃 [MongoDB] Atualizando documento do pedido #${pedido.id}`);
    this.collection.set(pedido.id, pedido);
  }

  deletar(id: number): void {
    console.log(`🍃 [MongoDB] Removendo documento do pedido #${id}`);
    this.collection.delete(id);
  }

  buscarPorId(id: number): Pedido | null {
    console.log(`🍃 [MongoDB] Buscando documento do pedido #${id}`);
    return this.collection.get(id) || null;
  }

  buscarTodos(): Pedido[] {
    console.log('🍃 [MongoDB] Buscando todos os documentos');
    return Array.from(this.collection.values());
  }

  buscarPorCliente(clienteId: number): Pedido[] {
    console.log(`🍃 [MongoDB] Buscando documentos do cliente #${clienteId}`);
    return Array.from(this.collection.values())
      .filter(p => p.cliente.id === clienteId);
  }
}
