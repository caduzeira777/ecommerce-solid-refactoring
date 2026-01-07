import { IEntregavel } from './IEntregavel';

/**
 * ✅ ISP: Interface para cálculo de frete
 */
export interface ICalculadoraFrete {
  calcularFrete(produto: IEntregavel, cepDestino: string): number;
  calcularPrazoEntrega(cepDestino: string): number;
  getNomeTransportadora(): string;
}
