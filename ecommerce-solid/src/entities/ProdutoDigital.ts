import { Produto } from './Produto';
import { IDownloadavel } from '../interfaces/IDownloadavel';

/**
 * ✅ LSP: ProdutoDigital pode ser usado em qualquer lugar que aceita Produto
 * ✅ ISP: Implementa apenas IDownloadavel (não precisa de IEntregavel)
 */
export class ProdutoDigital extends Produto implements IDownloadavel {
  constructor(
    id: number,
    nome: string,
    descricao: string,
    preco: number,
    public linkDownload: string,
    public tamanhoArquivoBytes: number,
    public formato: string,
    public diasParaExpirar: number
  ) {
    super(id, nome, descricao, preco);
  }

  getTamanhoFormatado(): string {
    const mb = this.tamanhoArquivoBytes / (1024 * 1024);
    return `${mb.toFixed(2)} MB`;
  }
}
