/**
 * ✅ ISP: Interface específica para produtos digitais
 */
export interface IDownloadavel {
  linkDownload: string;
  tamanhoArquivoBytes: number;
  formato: string;
  diasParaExpirar: number;
  getTamanhoFormatado(): string;
}
