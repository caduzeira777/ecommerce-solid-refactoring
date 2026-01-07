import { INotificador } from '../../interfaces/INotificador';
import { Pedido } from '../../entities/Pedido';

export class NotificadorSMS implements INotificador {
  enviarConfirmacaoPedido(pedido: Pedido): void {
    console.log(`📱 [SMS] Enviando para ${pedido.cliente.telefone}`);
    console.log(`   Mensagem: Pedido #${pedido.id} recebido com sucesso!`);
  }

  enviarAtualizacaoStatus(pedido: Pedido, novoStatus: string): void {
    console.log(`📱 [SMS] Atualização para ${pedido.cliente.telefone}`);
    console.log(`   Status do pedido #${pedido.id}: ${novoStatus}`);
  }

  enviarCodigoRastreio(pedido: Pedido, codigoRastreio: string): void {
    console.log(`📱 [SMS] Rastreio para ${pedido.cliente.telefone}`);
    console.log(`   Código: ${codigoRastreio}`);
  }

  getTipoNotificacao(): string {
    return 'SMS';
  }
}
