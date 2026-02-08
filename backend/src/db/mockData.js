/**
 * Zonas de risco mock – Energisa em todos os estados
 * AC, MT, MS, MG, PA, PB, PR, RJ, RO, SP, SE, TO
 */

export const mockZones = [
  // AC - Acre
  { id: 1, name: 'Subestação Rio Branco Centro', latitude: -9.0238, longitude: -70.8120, risk_level: 'high', description: 'Área com alta concentração de equipamentos', predicted_incidents: 8, last_maintenance: '2025-01-15' },
  { id: 2, name: 'Rede Cruzeiro do Sul', latitude: -7.6306, longitude: -72.6742, risk_level: 'medium', description: 'Trecho com vegetação amazônica próxima', predicted_incidents: 4, last_maintenance: '2025-02-01' },
  // MT - Mato Grosso
  { id: 3, name: 'Subestação Cuiabá Norte', latitude: -15.6014, longitude: -56.0979, risk_level: 'critical', description: 'Equipamento sobrecarregado - pico agrícola', predicted_incidents: 15, last_maintenance: '2024-12-20' },
  { id: 4, name: 'Rede Várzea Grande Industrial', latitude: -15.6467, longitude: -56.1322, risk_level: 'high', description: 'Zona industrial com alta demanda', predicted_incidents: 10, last_maintenance: '2025-01-28' },
  { id: 5, name: 'Distribuição Rondonópolis', latitude: -16.4673, longitude: -54.6312, risk_level: 'medium', description: 'Monitoramento de zona agrícola', predicted_incidents: 6, last_maintenance: '2025-02-05' },
  // MS - Mato Grosso do Sul
  { id: 6, name: 'Subestação Campo Grande', latitude: -20.4697, longitude: -54.6201, risk_level: 'high', description: 'Centro de distribuição regional', predicted_incidents: 11, last_maintenance: '2025-01-10' },
  { id: 7, name: 'Rede Dourados', latitude: -22.2231, longitude: -54.8124, risk_level: 'medium', description: 'Área com vegetação próxima', predicted_incidents: 5, last_maintenance: '2025-02-01' },
  { id: 8, name: 'Pantanal Corumbá', latitude: -19.0077, longitude: -57.6510, risk_level: 'low', description: 'Área recentemente manutenida', predicted_incidents: 2, last_maintenance: '2025-02-10' },
  // MG - Minas Gerais
  { id: 9, name: 'Subestação Uberlândia', latitude: -18.9186, longitude: -48.2772, risk_level: 'critical', description: 'Nó central do triângulo mineiro', predicted_incidents: 18, last_maintenance: '2024-11-15' },
  { id: 10, name: 'Rede Juiz de Fora', latitude: -21.7642, longitude: -43.3502, risk_level: 'high', description: 'Alta concentração residencial', predicted_incidents: 12, last_maintenance: '2025-01-20' },
  { id: 11, name: 'Distribuição Norte MG', latitude: -16.7352, longitude: -43.8632, risk_level: 'medium', description: 'Trecho com vegetação', predicted_incidents: 7, last_maintenance: '2025-02-03' },
  // PA - Pará
  { id: 12, name: 'Subestação Belém', latitude: -1.4560, longitude: -48.5039, risk_level: 'critical', description: 'Maior centro de distribuição Norte', predicted_incidents: 20, last_maintenance: '2024-12-01' },
  { id: 13, name: 'Rede Ananindeua', latitude: -1.3658, longitude: -48.3722, risk_level: 'high', description: 'Expansão urbana acelerada', predicted_incidents: 14, last_maintenance: '2025-01-05' },
  { id: 14, name: 'Amazônia Santarém', latitude: -2.4431, longitude: -54.7083, risk_level: 'medium', description: 'Logística fluvial complexa', predicted_incidents: 6, last_maintenance: '2025-01-25' },
  // PB - Paraíba
  { id: 15, name: 'Subestação João Pessoa', latitude: -7.1195, longitude: -34.8450, risk_level: 'critical', description: 'Capital - alta demanda costeira', predicted_incidents: 16, last_maintenance: '2024-12-15' },
  { id: 16, name: 'Rede Campina Grande', latitude: -7.2306, longitude: -35.8811, risk_level: 'high', description: 'Segunda maior cidade PB', predicted_incidents: 13, last_maintenance: '2025-01-12' },
  { id: 17, name: 'Sertão Patos', latitude: -7.0244, longitude: -37.2800, risk_level: 'medium', description: 'Área semiárida', predicted_incidents: 5, last_maintenance: '2025-02-08' },
  { id: 18, name: 'Litoral Cabedelo', latitude: -6.9808, longitude: -34.8333, risk_level: 'high', description: 'Porto e zona industrial', predicted_incidents: 9, last_maintenance: '2025-01-30' },
  // PR - Paraná
  { id: 19, name: 'Subestação Curitiba', latitude: -25.4284, longitude: -49.2733, risk_level: 'critical', description: 'Maior centro Sul do país', predicted_incidents: 22, last_maintenance: '2024-11-20' },
  { id: 20, name: 'Rede Londrina', latitude: -23.3045, longitude: -51.1628, risk_level: 'high', description: 'Polo agroindustrial', predicted_incidents: 11, last_maintenance: '2025-01-18' },
  { id: 21, name: 'Distribuição Maringá', latitude: -23.4205, longitude: -51.9333, risk_level: 'medium', description: 'Cidade planejada - boa infraestrutura', predicted_incidents: 6, last_maintenance: '2025-02-06' },
  // RJ - Rio de Janeiro
  { id: 22, name: 'Subestação Rio de Janeiro', latitude: -22.9068, longitude: -43.1729, risk_level: 'critical', description: 'Metrópole - complexidade máxima', predicted_incidents: 28, last_maintenance: '2024-10-15' },
  { id: 23, name: 'Rede Niterói', latitude: -22.8833, longitude: -43.1034, risk_level: 'high', description: 'Região metropolitana', predicted_incidents: 15, last_maintenance: '2025-01-08' },
  { id: 24, name: 'Distribuição São Gonçalo', latitude: -22.8269, longitude: -42.0829, risk_level: 'high', description: 'Maior município fluminense', predicted_incidents: 17, last_maintenance: '2024-12-28' },
  // RO - Rondônia
  { id: 25, name: 'Subestação Porto Velho', latitude: -8.7612, longitude: -63.9039, risk_level: 'high', description: 'Capital - expansão amazônica', predicted_incidents: 10, last_maintenance: '2025-01-22' },
  { id: 26, name: 'Rede Ji-Paraná', latitude: -10.8814, longitude: -61.9515, risk_level: 'medium', description: 'Segunda maior cidade', predicted_incidents: 5, last_maintenance: '2025-02-02' },
  { id: 27, name: 'Distribuição Ariquemes', latitude: -9.9089, longitude: -63.0403, risk_level: 'low', description: 'Área recentemente manutenida', predicted_incidents: 3, last_maintenance: '2025-02-12' },
  // SP - São Paulo (interior)
  { id: 28, name: 'Subestação Ribeirão Preto', latitude: -21.1695, longitude: -47.8099, risk_level: 'critical', description: 'Polo canavieiro e agro', predicted_incidents: 19, last_maintenance: '2024-12-05' },
  { id: 29, name: 'Rede São José Rio Preto', latitude: -20.8197, longitude: -49.3794, risk_level: 'high', description: 'Região noroeste paulista', predicted_incidents: 12, last_maintenance: '2025-01-14' },
  { id: 30, name: 'Distribuição Bauru', latitude: -22.3145, longitude: -49.0604, risk_level: 'medium', description: 'Centro-oeste paulista', predicted_incidents: 7, last_maintenance: '2025-02-04' },
  { id: 31, name: 'Rede Sorocaba', latitude: -23.5015, longitude: -47.4526, risk_level: 'high', description: 'Industrial - região metropolitana', predicted_incidents: 14, last_maintenance: '2025-01-25' },
  // SE - Sergipe
  { id: 32, name: 'Subestação Aracaju', latitude: -10.9472, longitude: -37.0731, risk_level: 'high', description: 'Capital - litoral NE', predicted_incidents: 11, last_maintenance: '2025-01-16' },
  { id: 33, name: 'Rede Socorro', latitude: -10.8550, longitude: -37.1261, risk_level: 'medium', description: 'Conurbação Aracaju', predicted_incidents: 6, last_maintenance: '2025-02-07' },
  { id: 34, name: 'Agreste Lagarto', latitude: -10.9176, longitude: -37.6565, risk_level: 'low', description: 'Interior sergipano', predicted_incidents: 3, last_maintenance: '2025-02-11' },
  // TO - Tocantins
  { id: 35, name: 'Subestação Palmas', latitude: -10.2491, longitude: -48.3243, risk_level: 'high', description: 'Capital federal do cerrado', predicted_incidents: 9, last_maintenance: '2025-01-26' },
  { id: 36, name: 'Rede Araguaína', latitude: -7.1924, longitude: -48.2044, risk_level: 'medium', description: 'Maior cidade Norte TO', predicted_incidents: 7, last_maintenance: '2025-02-01' },
  { id: 37, name: 'Distribuição Gurupi', latitude: -11.7299, longitude: -49.0686, risk_level: 'medium', description: 'Sul do estado', predicted_incidents: 5, last_maintenance: '2025-02-09' }
];
