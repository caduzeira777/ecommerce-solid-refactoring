import { ICalculadoraFrete } from '../../interfaces/ICalculadoraFrete';
import { IEntregavel } from '../../interfaces/IEntregavel';

export class CalculadoraFreteCorreios implements ICalculadoraFrete {
  private readonly TAXA_POR_KG = 5.50;
  private readonly TAXA_BASE = 15.00;

  calcularFrete(produto: IEntregavel, cepDestino: string): number {
    console.log(`🚚 [Correios] Calculando frete para ${cepDestino}`);
    return this.TAXA_BASE + (produto.peso * this.TAXA_POR_KG);
  }

  calcularPrazoEntrega(cepDestino: string): number {
    return 10; // 10 dias úteis
  }

  getNomeTransportadora(): string {
    return 'Correios (PAC)';
  }
}
