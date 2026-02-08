/**
 * IMRE - Índice Municipal de Risco Elétrico
 * Fórmula: (acidentes * peso1 + obras * peso2 + ocorrencias * peso3) * fatorSazonal
 */

const PESO_ACIDENTES = 0.5;
const PESO_OBRAS = 0.3;
const PESO_OCORRENCIAS = 0.2;

const LIMITE_BAIXO = 2.0;
const LIMITE_MEDIO = 5.0;

function getFatorSazonal() {
  const mes = new Date().getMonth() + 1;
  // Dez-Feb (12,1,2): maior demanda - verão
  if ([12, 1, 2].includes(mes)) return 1.15;
  // Mar-May, Sep-Nov: média
  if ([3, 4, 5, 9, 10, 11].includes(mes)) return 1.05;
  // Jun-Aug: inverno
  return 1.0;
}

function classificarIMRE(valor) {
  if (valor < LIMITE_BAIXO) return 'BAIXO';
  if (valor < LIMITE_MEDIO) return 'MÉDIO';
  return 'CRÍTICO';
}

export async function calculateIMRE(municipioId, query) {
  const anoAtual = new Date().getFullYear();
  const trimestreInicio = new Date(anoAtual, 0, 1).toISOString().slice(0, 10);
  const hoje = new Date().toISOString().slice(0, 10);

  const [acidentesRes, obrasRes, ocorrenciasRes] = await Promise.all([
    query(
      `SELECT COUNT(*)::int as total FROM acidentes 
       WHERE municipio_id = $1 AND data >= $2 AND data <= $3`,
      [municipioId, trimestreInicio, hoje]
    ),
    query(
      `SELECT COUNT(*)::int as total FROM obras 
       WHERE municipio_id = $1 AND (status = 'em_andamento' OR (data_fim >= $2 AND data_inicio <= $3))`,
      [municipioId, trimestreInicio, hoje]
    ),
    query(
      `SELECT COUNT(*)::int as total FROM ocorrencias 
       WHERE municipio_id = $1 AND data >= $2 AND data <= $3`,
      [municipioId, trimestreInicio, hoje]
    )
  ]);

  const acidentes = acidentesRes.rows[0]?.total ?? 0;
  const obras = obrasRes.rows[0]?.total ?? 0;
  const ocorrencias = ocorrenciasRes.rows[0]?.total ?? 0;

  const fatorSazonal = getFatorSazonal();
  const valor = (acidentes * PESO_ACIDENTES + obras * PESO_OBRAS + ocorrencias * PESO_OCORRENCIAS) * fatorSazonal;
  const valorArredondado = Math.round(valor * 100) / 100;

  return {
    valor: valorArredondado,
    classificacao: classificarIMRE(valorArredondado),
    componentes: { acidentes, obras, ocorrencias },
    fatorSazonal
  };
}

export async function getRanking(query) {
  const { rows: municipios } = await query('SELECT id, nome FROM municipios ORDER BY nome');
  const resultados = [];

  for (const m of municipios) {
    const { valor } = await calculateIMRE(m.id, query);
    resultados.push({ municipioId: m.id, nome: m.nome, imre: valor });
  }

  resultados.sort((a, b) => b.imre - a.imre);
  return resultados.map((r, i) => ({ ...r, posicao: i + 1 }));
}

export { classificarIMRE, getFatorSazonal };
