import { INotificador } from '../../interfaces/INotificador';
import { Pedido } from '../../entities/Pedido';

export class NotificadorEmail implements INotificador {
  enviarConfirmacaoPedido(pedido: Pedido): void {
    console.log(`📧 [EMAIL] Enviando confirmação para ${pedido.cliente.email}`);
    console.log(`   Assunto: Pedido #${pedido.id} Confirmado!`);
  }

  enviarAtualizacaoStatus(pedido: Pedido, novoStatus: string): void {
    console.log(`📧 [EMAIL] Atualização de status para ${pedido.cliente.email}`);
    console.log(`   O status do seu pedido #${pedido.id} mudou para: ${novoStatus}`);
  }

  enviarCodigoRastreio(pedido: Pedido, codigoRastreio: string): void {
    console.log(`📧 [EMAIL] Código de rastreio enviado para ${pedido.cliente.email}`);
    console.log(`   Seu código: ${codigoRastreio}`);
  }

  getTipoNotificacao(): string {
    return 'E-mail';
  }
}
