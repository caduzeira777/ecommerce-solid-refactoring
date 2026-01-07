import { INotificador } from '../../interfaces/INotificador';
import { Pedido } from '../../entities/Pedido';

export class NotificadorWhatsApp implements INotificador {
  enviarConfirmacaoPedido(pedido: Pedido): void {
    console.log('💬 [WHATSAPP] Enviando mensagem de boas-vindas');
    console.log(`   Mensagem: Olá ${pedido.cliente.nome}, seu pedido #${pedido.id} foi criado!`);
  }

  enviarAtualizacaoStatus(pedido: Pedido, novoStatus: string): void {
    console.log('💬 [WHATSAPP] Atualização de status');
    console.log(`   Mensagem: 📦 Seu pedido agora está: ${novoStatus}`);
  }

  enviarCodigoRastreio(pedido: Pedido, codigoRastreio: string): void {
    console.log('💬 [WHATSAPP] Enviando rastreio');
    console.log(`   Mensagem: 🚚 Rastreie seu pedido: ${codigoRastreio}`);
  }

  getTipoNotificacao(): string {
    return 'WhatsApp';
  }
}
