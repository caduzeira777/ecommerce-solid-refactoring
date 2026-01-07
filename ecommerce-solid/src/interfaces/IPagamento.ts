import { Pedido } from '../entities/Pedido';

/**
 * ✅ OCP: Interface para pagamentos - novos meios de pagamento
 * podem ser adicionados sem modificar código existente
 */
export interface IPagamento {
  processarPagamento(pedido: Pedido, valor: number): boolean;
  getNomePagamento(): string;
  estornar(transacaoId: string): boolean;
}
