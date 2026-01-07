/**
 * ✅ LSP: Classe base abstrata para todos os produtos
 */
export abstract class Produto {
  constructor(
    public id: number,
    public nome: string,
    public descricao: string,
    public preco: number
  ) {}
}
