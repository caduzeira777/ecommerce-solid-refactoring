# 🛒 E-commerce Refatorado com SOLID
rga:202426610031
nome do aluno:Carlos Eduardo Fontenelle Pelito

> Trabalho de Engenharia de Software - Refatoração aplicando os 5 princípios SOLID

## 📚 Sobre o Projeto

Este projeto é uma refatoração completa de um sistema de e-commerce que originalmente 
violava os princípios SOLID. O código foi reestruturado para demonstrar a aplicação 
correta de cada princípio.

### 🔗 Repositório Original (com erros)
[https://github.com/maikonb/ecommerce-versao-com-erros-solid](https://github.com/maikonb/ecommerce-versao-com-erros-solid)

---

## 🎯 Princípios SOLID Aplicados

### 1️⃣ SRP - Single Responsibility Principle
**"Uma classe deve ter apenas um motivo para mudar"**

**Problema no código original:**
- A classe `Pedido` fazia tudo: salvava no banco, enviava email, processava pagamento

**Solução aplicada:**
- `Pedido` → Apenas dados do pedido
- `PedidoRepository` → Persistência no banco
- `NotificadorEmail` → Envio de notificações
- `PedidoService` → Orquestração das operações

```
src/entities/Pedido.ts        → Apenas dados
src/repositories/             → Apenas persistência  
src/services/notificacao/     → Apenas notificações
src/services/PedidoService.ts → Orquestração
```

---

### 2️⃣ OCP - Open/Closed Principle
**"Aberto para extensão, fechado para modificação"**

**Problema no código original:**
- Vários `if/else` para tipos de pagamento e desconto
- Para adicionar novo pagamento, precisava modificar código existente

**Solução aplicada:**
- Interface `IPagamento` com implementações específicas
- Interface `IDesconto` com diferentes estratégias
- Novos tipos podem ser adicionados sem alterar código existente

```typescript
// ✅ DEPOIS (refatorado)
pagamento.processarPagamento(pedido, valor);
```

```
src/interfaces/IPagamento.ts
src/services/pagamento/PagamentoCartaoCredito.ts
src/services/pagamento/PagamentoBoleto.ts
src/services/pagamento/PagamentoPix.ts
```

---

### 3️⃣ LSP - Liskov Substitution Principle
**"Subtipos devem ser substituíveis por seus tipos base"**

**Problema no código original:**
- `ProdutoDigital` herdava método `calcularFrete()` que não fazia sentido
- Violava o contrato da classe base

**Solução aplicada:**
- `Produto` é classe base abstrata com atributos comuns
- `ProdutoFisico` implementa `IEntregavel`
- `ProdutoDigital` implementa `IDownloadavel`
- Cada subtipo pode substituir o tipo base sem quebrar o sistema

```
src/entities/Produto.ts        → Classe base abstrata
src/entities/ProdutoFisico.ts  → Implementa IEntregavel
src/entities/ProdutoDigital.ts → Implementa IDownloadavel
```

---

### 4️⃣ ISP - Interface Segregation Principle
**"Clientes não devem depender de interfaces que não usam"**

**Problema no código original:**
- Interface única `IProduto` com métodos de frete E download
- `ProdutoDigital` era forçado a implementar `calcularFrete()`
- `ProdutoFisico` era forçado a implementar `getLinkDownload()`

**Solução aplicada:**
- `IEntregavel` → Apenas para produtos físicos
- `IDownloadavel` → Apenas para produtos digitais
- Cada classe implementa apenas o que precisa

```typescript
// ✅ Interfaces segregadas
interface IEntregavel {
    getPeso(): number;
    getAltura(): number;
    calcularVolume(): number;
}

interface IDownloadavel {
    getLinkDownload(): string;
    getTamanhoArquivo(): number;
}
```

```
src/interfaces/IEntregavel.ts
src/interfaces/IDownloadavel.ts
```

---

### 5️⃣ DIP - Dependency Inversion Principle
**"Dependa de abstrações, não de implementações"**

**Problema no código original:**
- Classes instanciavam dependências diretamente
- `new MySQLConnection()` dentro da classe `Pedido`
- Alto acoplamento, difícil de testar

**Solução aplicada:**
- `PedidoService` recebe dependências via construtor
- Depende de interfaces (`IPedidoRepository`, `INotificador`)
- Fácil trocar MySQL por MongoDB, Email por SMS

```typescript
// ✅ DEPOIS (refatorado)
class PedidoService {
    constructor(
        private repository: IPedidoRepository,  // Abstração
        private notificadores: INotificador[]   // Abstração
    ) {}
}
```

```
src/interfaces/IPedidoRepository.ts
src/repositories/PedidoRepositoryMySQL.ts
src/repositories/PedidoRepositoryMongoDB.ts
```

---

## 🚀 Como Executar

### Pré-requisitos
- Node.js 18+
- npm ou yarn

### Instalação

```bash
# Instale as dependências
npm install

# Execute em modo desenvolvimento
npm run dev

# Ou compile e execute
npm run build
npm start
```
