import { Pedido } from '../entities/Pedido';

/**
 * ✅ DIP: Abstração para notificações
 */
export interface INotificador {
  enviarConfirmacaoPedido(pedido: Pedido): void;
  enviarAtualizacaoStatus(pedido: Pedido, novoStatus: string): void;
  enviarCodigoRastreio(pedido: Pedido, codigoRastreio: string): void;
  getTipoNotificacao(): string;
}
