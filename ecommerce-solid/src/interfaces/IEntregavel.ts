/**
 * ✅ ISP: Interface específica para produtos que podem ser entregues fisicamente
 */
export interface IEntregavel {
  peso: number;
  altura: number;
  largura: number;
  profundidade: number;
  enderecoEntrega?: string;
  setEnderecoEntrega(endereco: string): void;
  calcularVolume(): number;
}
