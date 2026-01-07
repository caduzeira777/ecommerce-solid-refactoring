import { ICalculadoraFrete } from '../../interfaces/ICalculadoraFrete';
import { IEntregavel } from '../../interfaces/IEntregavel';

export class CalculadoraFreteSedex implements ICalculadoraFrete {
  private readonly TAXA_POR_KG = 8.50;
  private readonly TAXA_BASE = 35.00;

  calcularFrete(produto: IEntregavel, cepDestino: string): number {
    console.log(`🚀 [SEDEX] Calculando frete expresso para ${cepDestino}`);
    return this.TAXA_BASE + (produto.peso * this.TAXA_POR_KG);
  }

  calcularPrazoEntrega(cepDestino: string): number {
    return 2; // 2 dias úteis
  }

  getNomeTransportadora(): string {
    return 'Correios (SEDEX)';
  }
}
