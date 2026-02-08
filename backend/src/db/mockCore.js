/**
 * Dados mock das distribuidoras Energisa – todos os estados de atuação
 * AC, MT, MS, MG, PA, PB, PR, RJ, RO, SP, SE, TO
 */

export const mockMunicipios = [
  // AC - Acre
  { id: 1, nome: 'Rio Branco', uf: 'AC', codigo_ibge: '1200401', latitude: -9.0238, longitude: -70.8120 },
  { id: 2, nome: 'Cruzeiro do Sul', uf: 'AC', codigo_ibge: '1200203', latitude: -7.6306, longitude: -72.6742 },
  // MT - Mato Grosso
  { id: 3, nome: 'Cuiabá', uf: 'MT', codigo_ibge: '5103403', latitude: -15.6014, longitude: -56.0979 },
  { id: 4, nome: 'Várzea Grande', uf: 'MT', codigo_ibge: '5108402', latitude: -15.6467, longitude: -56.1322 },
  { id: 5, nome: 'Rondonópolis', uf: 'MT', codigo_ibge: '5107602', latitude: -16.4673, longitude: -54.6312 },
  // MS - Mato Grosso do Sul
  { id: 6, nome: 'Campo Grande', uf: 'MS', codigo_ibge: '5002704', latitude: -20.4697, longitude: -54.6201 },
  { id: 7, nome: 'Dourados', uf: 'MS', codigo_ibge: '5003702', latitude: -22.2231, longitude: -54.8124 },
  { id: 8, nome: 'Corumbá', uf: 'MS', codigo_ibge: '5003207', latitude: -19.0077, longitude: -57.6510 },
  // MG - Minas Gerais
  { id: 9, nome: 'Uberlândia', uf: 'MG', codigo_ibge: '3170206', latitude: -18.9186, longitude: -48.2772 },
  { id: 10, nome: 'Juiz de Fora', uf: 'MG', codigo_ibge: '3136702', latitude: -21.7642, longitude: -43.3502 },
  { id: 11, nome: 'Montes Claros', uf: 'MG', codigo_ibge: '3143302', latitude: -16.7352, longitude: -43.8632 },
  // PA - Pará
  { id: 12, nome: 'Belém', uf: 'PA', codigo_ibge: '1501402', latitude: -1.4560, longitude: -48.5039 },
  { id: 13, nome: 'Ananindeua', uf: 'PA', codigo_ibge: '1500800', latitude: -1.3658, longitude: -48.3722 },
  { id: 14, nome: 'Santarém', uf: 'PA', codigo_ibge: '1506807', latitude: -2.4431, longitude: -54.7083 },
  // PB - Paraíba
  { id: 15, nome: 'João Pessoa', uf: 'PB', codigo_ibge: '2507507', latitude: -7.1195, longitude: -34.8450 },
  { id: 16, nome: 'Campina Grande', uf: 'PB', codigo_ibge: '2504009', latitude: -7.2306, longitude: -35.8811 },
  { id: 17, nome: 'Patos', uf: 'PB', codigo_ibge: '2510808', latitude: -7.0244, longitude: -37.2800 },
  { id: 18, nome: 'Cabedelo', uf: 'PB', codigo_ibge: '2503209', latitude: -6.9808, longitude: -34.8333 },
  { id: 19, nome: 'Bayeux', uf: 'PB', codigo_ibge: '2501807', latitude: -7.1238, longitude: -34.9294 },
  // PR - Paraná
  { id: 20, nome: 'Curitiba', uf: 'PR', codigo_ibge: '4106902', latitude: -25.4284, longitude: -49.2733 },
  { id: 21, nome: 'Londrina', uf: 'PR', codigo_ibge: '4113700', latitude: -23.3045, longitude: -51.1628 },
  { id: 22, nome: 'Maringá', uf: 'PR', codigo_ibge: '4115200', latitude: -23.4205, longitude: -51.9333 },
  // RJ - Rio de Janeiro
  { id: 23, nome: 'Rio de Janeiro', uf: 'RJ', codigo_ibge: '3304557', latitude: -22.9068, longitude: -43.1729 },
  { id: 24, nome: 'Niterói', uf: 'RJ', codigo_ibge: '3303302', latitude: -22.8833, longitude: -43.1034 },
  { id: 25, nome: 'São Gonçalo', uf: 'RJ', codigo_ibge: '3304904', latitude: -22.8269, longitude: -42.0829 },
  // RO - Rondônia
  { id: 26, nome: 'Porto Velho', uf: 'RO', codigo_ibge: '1100205', latitude: -8.7612, longitude: -63.9039 },
  { id: 27, nome: 'Ji-Paraná', uf: 'RO', codigo_ibge: '1100122', latitude: -10.8814, longitude: -61.9515 },
  { id: 28, nome: 'Ariquemes', uf: 'RO', codigo_ibge: '1100023', latitude: -9.9089, longitude: -63.0403 },
  // SP - São Paulo (interior)
  { id: 29, nome: 'Ribeirão Preto', uf: 'SP', codigo_ibge: '3543402', latitude: -21.1695, longitude: -47.8099 },
  { id: 30, nome: 'São José do Rio Preto', uf: 'SP', codigo_ibge: '3549805', latitude: -20.8197, longitude: -49.3794 },
  { id: 31, nome: 'Bauru', uf: 'SP', codigo_ibge: '3506003', latitude: -22.3145, longitude: -49.0604 },
  { id: 32, nome: 'Sorocaba', uf: 'SP', codigo_ibge: '3552205', latitude: -23.5015, longitude: -47.4526 },
  // SE - Sergipe
  { id: 33, nome: 'Aracaju', uf: 'SE', codigo_ibge: '2800308', latitude: -10.9472, longitude: -37.0731 },
  { id: 34, nome: 'Nossa Senhora do Socorro', uf: 'SE', codigo_ibge: '2804805', latitude: -10.8550, longitude: -37.1261 },
  { id: 35, nome: 'Lagarto', uf: 'SE', codigo_ibge: '2803500', latitude: -10.9176, longitude: -37.6565 },
  // TO - Tocantins
  { id: 36, nome: 'Palmas', uf: 'TO', codigo_ibge: '1721000', latitude: -10.2491, longitude: -48.3243 },
  { id: 37, nome: 'Araguaína', uf: 'TO', codigo_ibge: '1702109', latitude: -7.1924, longitude: -48.2044 },
  { id: 38, nome: 'Gurupi', uf: 'TO', codigo_ibge: '1709500', latitude: -11.7299, longitude: -49.0686 }
];

// Dados de acidentes, obras e ocorrências por município (variados para gerar IMRE realista)
const mockDadosPorMunicipio = {
  1: { acidentes: 1, obras: 2, ocorrencias: 3 },
  2: { acidentes: 0, obras: 0, ocorrencias: 2 },
  3: { acidentes: 2, obras: 4, ocorrencias: 5 },
  4: { acidentes: 1, obras: 2, ocorrencias: 3 },
  5: { acidentes: 0, obras: 1, ocorrencias: 2 },
  6: { acidentes: 2, obras: 3, ocorrencias: 4 },
  7: { acidentes: 1, obras: 2, ocorrencias: 2 },
  8: { acidentes: 0, obras: 1, ocorrencias: 1 },
  9: { acidentes: 3, obras: 5, ocorrencias: 6 },
  10: { acidentes: 2, obras: 4, ocorrencias: 5 },
  11: { acidentes: 1, obras: 2, ocorrencias: 3 },
  12: { acidentes: 4, obras: 6, ocorrencias: 8 },
  13: { acidentes: 2, obras: 4, ocorrencias: 5 },
  14: { acidentes: 1, obras: 2, ocorrencias: 3 },
  15: { acidentes: 3, obras: 5, ocorrencias: 7 },
  16: { acidentes: 4, obras: 6, ocorrencias: 9 },
  17: { acidentes: 2, obras: 3, ocorrencias: 4 },
  18: { acidentes: 1, obras: 2, ocorrencias: 3 },
  19: { acidentes: 2, obras: 3, ocorrencias: 4 },
  20: { acidentes: 5, obras: 8, ocorrencias: 12 },
  21: { acidentes: 3, obras: 5, ocorrencias: 7 },
  22: { acidentes: 2, obras: 4, ocorrencias: 5 },
  23: { acidentes: 8, obras: 12, ocorrencias: 18 },
  24: { acidentes: 4, obras: 6, ocorrencias: 9 },
  25: { acidentes: 5, obras: 8, ocorrencias: 10 },
  26: { acidentes: 2, obras: 3, ocorrencias: 4 },
  27: { acidentes: 1, obras: 2, ocorrencias: 3 },
  28: { acidentes: 0, obras: 1, ocorrencias: 2 },
  29: { acidentes: 4, obras: 6, ocorrencias: 8 },
  30: { acidentes: 3, obras: 5, ocorrencias: 6 },
  31: { acidentes: 2, obras: 4, ocorrencias: 5 },
  32: { acidentes: 4, obras: 6, ocorrencias: 7 },
  33: { acidentes: 2, obras: 4, ocorrencias: 5 },
  34: { acidentes: 1, obras: 2, ocorrencias: 3 },
  35: { acidentes: 0, obras: 1, ocorrencias: 2 },
  36: { acidentes: 2, obras: 4, ocorrencias: 5 },
  37: { acidentes: 3, obras: 5, ocorrencias: 6 },
  38: { acidentes: 1, obras: 2, ocorrencias: 3 }
};

function calcMockIMRE(dados) {
  const valor = (dados.acidentes * 0.5 + dados.obras * 0.3 + dados.ocorrencias * 0.2) * 1.05;
  return Math.round(valor * 100) / 100;
}

function classificarIMRE(valor) {
  if (valor < 2.0) return 'BAIXO';
  if (valor < 5.0) return 'MÉDIO';
  return 'CRÍTICO';
}

export function mockIMRE(municipioId) {
  const dados = mockDadosPorMunicipio[municipioId] || { acidentes: 0, obras: 0, ocorrencias: 0 };
  const fatorSazonal = 1.05;
  const valor = (dados.acidentes * 0.5 + dados.obras * 0.3 + dados.ocorrencias * 0.2) * fatorSazonal;
  const valorArredondado = Math.round(valor * 100) / 100;

  const municipio = mockMunicipios.find((m) => m.id === municipioId);
  const rankingAtual = mockMunicipios
    .map((m) => {
      const d = mockDadosPorMunicipio[m.id] || { acidentes: 0, obras: 0, ocorrencias: 0 };
      return { municipioId: m.id, nome: m.nome, imre: calcMockIMRE(d) };
    })
    .sort((a, b) => b.imre - a.imre)
    .map((r, i) => ({ ...r, posicao: i + 1 }));

  const rankingEntry = rankingAtual.find((r) => r.municipioId === municipioId);

  return {
    municipio: municipio ? { id: municipio.id, nome: municipio.nome } : null,
    indice: valorArredondado,
    classificacao: classificarIMRE(valorArredondado),
    componentes: dados,
    fatorSazonal: 1.05,
    ranking: {
      posicao: rankingEntry?.posicao ?? null,
      total: mockMunicipios.length,
      comparativo: rankingAtual.map((r) => ({ nome: r.nome, imre: r.imre, posicao: r.posicao }))
    }
  };
}
