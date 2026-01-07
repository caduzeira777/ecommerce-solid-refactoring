import { Cliente } from './entities/Cliente';
import { ProdutoFisico } from './entities/ProdutoFisico';
import { ProdutoDigital } from './entities/ProdutoDigital';
import { ItemPedido } from './entities/ItemPedido';

import { PedidoRepositoryMySQL } from './repositories/PedidoRepositoryMySQL';

import { NotificadorEmail } from './services/notificacao/NotificadorEmail';
import { NotificadorWhatsApp } from './services/notificacao/NotificadorWhatsApp';

import { CalculadoraFreteSedex } from './services/frete/CalculadoraFreteSedex';

import { PagamentoCartaoCredito } from './services/pagamento/PagamentoCartaoCredito';
import { PagamentoPix } from './services/pagamento/PagamentoPix';

import { DescontoClienteVIP } from './services/desconto/DescontoClienteVIP';
import { DescontoCupom } from './services/desconto/DescontoCupom';

import { PedidoService } from './services/PedidoService';

import { INotificador } from './interfaces/INotificador';

/**
 * 🎓 DEMONSTRAÇÃO DOS PRINCÍPIOS SOLID
 */
function main(): void {
  console.log('╔════════════════════════════════════════════════════════════╗');
  console.log('║     🎓 E-COMMERCE REFATORADO COM SOLID                     ║');
  console.log('║     Demonstração dos 5 princípios                          ║');
  console.log('╚════════════════════════════════════════════════════════════╝\n');

  // ====================================================================
  // ✅ DIP: Configurando dependências via injeção
  // ====================================================================
  
  const repository = new PedidoRepositoryMySQL();
  
  const notificadores: INotificador[] = [
    new NotificadorEmail(),
    new NotificadorWhatsApp()
  ];
  
  const calculadoraFrete = new CalculadoraFreteSedex();
  
  // Serviço com injeção de dependência
  const pedidoService = new PedidoService(
    repository,
    notificadores,
    calculadoraFrete
  );

  // ====================================================================
  // Criando entidades
  // ====================================================================
  
  const cliente = new Cliente(
    1,
    'Maria Silva',
    'maria@email.com',
    '11999998888',
    true // VIP
  );
  
  // ✅ LSP/ISP: Produtos físicos e digitais tratados polimorficamente
  
  const notebook = new ProdutoFisico(
    101,
    'Notebook Gamer',
    'Notebook com RTX 4080',
    5999.90,
    2.5,   // peso kg
    3.0,   // altura cm
    40.0,  // largura cm
    30.0   // profundidade cm
  );
  
  const mouse = new ProdutoFisico(
    102,
    'Mouse Gamer RGB',
    'Mouse com 16000 DPI',
    299.90,
    0.15,  // peso kg
    4.0,   // altura cm
    7.0,   // largura cm
    12.0   // profundidade cm
  );
  
  const ebook = new ProdutoDigital(
    201,
    'E-book: Clean Code',
    'Robert C. Martin',
    49.90,
    'https://download.com/clean-code.pdf',
    15000000, // 15MB
    'PDF',
    365
  );

  // ====================================================================
  // ✅ SRP: Orquestrando o pedido via PedidoService
  // ====================================================================
  
  const itens = [
    new ItemPedido(notebook, 1),
    new ItemPedido(mouse, 2),
    new ItemPedido(ebook, 1)
  ];

  const pedido = pedidoService.criarPedido(cliente, itens, '01001-000');

  // ====================================================================
  // ✅ OCP: Aplicando descontos sem alterar a classe Pedido
  // ====================================================================
  
  const cupom = new DescontoCupom('SOLID20', 0.20, 1000);
  const descontoVip = new DescontoClienteVIP();

  pedidoService.aplicarDesconto(pedido, cupom);
  pedidoService.aplicarDesconto(pedido, descontoVip);

  // ====================================================================
  // ✅ OCP: Escolhendo método de pagamento
  // ====================================================================
  
  const pagamento = new PagamentoCartaoCredito('1234567812345678', '123', '12/28');
  // const pagamento = new PagamentoPix('maria@pix.com');
  
  pedidoService.finalizarPedido(pedido, pagamento);

  // ====================================================================
  // Fluxo pós-venda
  // ====================================================================
  
  setTimeout(() => {
    console.log('\n--- 2 dias depois ---');
    pedidoService.adicionarRastreio(pedido, 'BR123456789SP');
  }, 1000);
}

main();
