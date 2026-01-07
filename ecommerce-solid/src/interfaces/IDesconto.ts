import { Pedido } from '../entities/Pedido';

/**
 * ✅ OCP: Interface para descontos - novos tipos de desconto
 * podem ser criados sem alterar código existente
 */
export interface IDesconto {
  calcularDesconto(pedido: Pedido): number;
  getDescricao(): string;
  isAplicavel(pedido: Pedido): boolean;
}
