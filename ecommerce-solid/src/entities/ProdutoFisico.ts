import { Produto } from './Produto';
import { IEntregavel } from '../interfaces/IEntregavel';

/**
 * ✅ LSP: ProdutoFisico pode ser usado em qualquer lugar que aceita Produto
 * ✅ ISP: Implementa apenas IEntregavel (não precisa de IDownloadavel)
 */
export class ProdutoFisico extends Produto implements IEntregavel {
  public enderecoEntrega?: string;

  constructor(
    id: number,
    nome: string,
    descricao: string,
    preco: number,
    public peso: number,
    public altura: number,
    public largura: number,
    public profundidade: number
  ) {
    super(id, nome, descricao, preco);
  }

  setEnderecoEntrega(endereco: string): void {
    this.enderecoEntrega = endereco;
  }

  calcularVolume(): number {
    return this.altura * this.largura * this.profundidade;
  }
}
