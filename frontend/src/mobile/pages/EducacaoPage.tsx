import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, Share2 } from 'lucide-react';
import { MobileCard, MobileHeader } from '../components';

type FaqItem = {
  id: string;
  pergunta: string;
  resposta: string;
  categoria?: string;
};

const FAQ: FaqItem[] = [
  { id: '1', pergunta: 'Qual a distância segura da rede elétrica?', resposta: 'Para atividades comuns, mantenha pelo menos 3 metros de distância. Em obras, podas e manutenções próximas à rede, a distância mínima recomendada é de 5 metros. Trabalhos em altura ou com equipamentos exigem distância ainda maior. Em caso de dúvida, consulte sempre o Protocolo Zona Segura antes de iniciar.', categoria: 'Distância e proximidade' },
  { id: '2', pergunta: 'O que fazer se encontrar um fio caído?', resposta: 'Nunca se aproxime de fios no chão. Mantenha-se a pelo menos 10 metros de distância. Não toque em pessoas ou objetos em contato com o fio. Avise imediatamente a Energisa pelo 0800 ou denuncie pelo app SIGPREO. Se houver vítima, ligue 193 (Corpo de Bombeiros) e 192 (SAMU).', categoria: 'Emergências' },
  { id: '3', pergunta: 'Posso podar árvore que encosta na rede?', resposta: 'Não. A poda de vegetação próxima à rede elétrica é trabalho especializado e deve ser feita pela concessionária. Árvores encostando na rede causam curtos-circuitos, incêndios e riscos de eletrocução. Denuncie pelo app e solicite a poda preventiva. Nunca suba em árvore próxima à rede.', categoria: 'Vegetação' },
  { id: '4', pergunta: 'Posso construir ou reformar perto da rede?', resposta: 'Sim, mas é obrigatório validar as condições antes. Use o Protocolo Zona Segura no app para registrar a intervenção: tipo de trabalho, distância da rede, uso de EPI e validação técnica. O resultado indica se a situação está controlada ou se há risco. Em caso de risco elevado, a concessionária será acionada.', categoria: 'Obras e construções' },
  { id: '5', pergunta: 'O que fazer com poste inclinado ou danificado?', resposta: 'Postes inclinados podem cair a qualquer momento, causando acidentes graves. Denuncie imediatamente pelo app, informando localização e descrição. Não se aproxime do poste. Se houver fio no chão junto ao poste, siga as orientações de emergência para fios caídos.', categoria: 'Infraestrutura' },
  { id: '6', pergunta: 'Posso soltar pipa perto da rede?', resposta: 'Não. Pipas são uma das principais causas de acidentes com energia. Cerol e linha metálica são proibidos em diversos estados (cortam cabos e causam choques). Solte pipas apenas em locais abertos e distantes da rede. Pipas presas: nunca tente retirar – avise a concessionária.', categoria: 'Atividades de lazer' },
  { id: '7', pergunta: 'O que é o Protocolo Zona Segura?', resposta: 'Checklist digital alinhado à NR-10 e NR-35 para validar intervenções próximas à rede (obras, podas, manutenções). Você informa tipo de atividade, distância da rede, uso de EPI e validação técnica. O sistema gera selo: Situação Controlada ou Risco Elevado. Em risco elevado, a concessionária é acionada.', categoria: 'Protocolo' },
  { id: '8', pergunta: 'Como denunciar um risco elétrico?', resposta: 'Use o botão "Denunciar risco elétrico" no app. Informe o tipo de problema (poste inclinado, fio exposto, árvore na rede etc.), adicione foto se possível e permita a localização. Você receberá um protocolo para acompanhar. A classificação de risco é feita automaticamente.', categoria: 'Denúncias' },
  { id: '9', pergunta: 'Como acompanhar uma denúncia que fiz?', resposta: 'Após enviar a denúncia, você recebe um número de protocolo (ex: DEN-2025-00001). Use o botão "Consultar zona segura" no app, digite o protocolo e acompanhe o status: Aberta, Em análise, Ordem gerada ou Concluída. Você também pode compartilhar o protocolo com outras pessoas.', categoria: 'Denúncias' },
  { id: '10', pergunta: 'Posso usar andaime ou escada perto da rede?', resposta: 'Muito cuidado. Mantenha no mínimo 5 metros de distância. Verifique se não há vento forte e se a base está estável. Nunca aproxime equipamentos metálicos da rede. Use o Protocolo Zona Segura para validar antes de iniciar. Em caso de dúvida, consulte a concessionária.', categoria: 'Obras e construções' },
  { id: '11', pergunta: 'O que fazer se a luz cair e ficar fio balançando?', resposta: 'Não se aproxime. Fios soltos ou balançando podem tocar o chão ou pessoas a qualquer momento. Mantenha distância e avise a Energisa imediatamente. Se estiver dentro de casa e o fio caiu no quintal, não saia. Avise pelos telefones de emergência.', categoria: 'Emergências' },
  { id: '12', pergunta: 'Por que não devo subir em postes ou torres?', resposta: 'Postes e torres têm alta tensão. O contato pode causar eletrocução fatal. Apenas trabalhadores capacitados conforme NR-10 e NR-35, com EPI e autorização, podem realizar trabalhos em altura na rede. Resgatar pipa: nunca tente. Denuncie e aguarde a concessionária.', categoria: 'Infraestrutura' },
  { id: '13', pergunta: 'O que é EPI e por que é obrigatório?', resposta: 'EPI é Equipamento de Proteção Individual (luvas isolantes, capacete, botas, cinto etc.). A NR-10 exige EPI em trabalhos com eletricidade; a NR-35, em trabalho em altura. O Protocolo Zona Segura valida uso de EPI conforme as normas. Sem EPI, o selo pode ser REPROVADO.', categoria: 'Obras e construções' },
  { id: '14', pergunta: 'Posso instalar antena ou painel solar perto da rede?', resposta: 'Instalações que envolvem altura ou metais próximos à rede exigem validação prévia. Use o Protocolo Zona Segura no app e informe tipo de trabalho e distância. A concessionária pode orientar ou solicitar desligamento temporário da rede para segurança.', categoria: 'Obras e construções' },
  { id: '15', pergunta: 'O app SIGPREO funciona em todas as áreas Energisa?', resposta: 'Sim. O app SIGPREO está disponível para os 12 estados de concessão da Energisa: AC, MT, MS, MG, PA, PB, PR, RJ, RO, SP, SE e TO. Você pode denunciar riscos, consultar protocolos e acessar as perguntas frequentes em qualquer lugar.', categoria: 'App' },
  { id: '16', pergunta: 'Como órgãos públicos e municípios podem enviar dados ao SIGPREO?', resposta: 'Defensoria, prefeituras, CREA, corpo de bombeiros e demais órgãos podem enviar dados por: (1) Portal web – Gestão de Denúncias com credenciais institucionais; (2) Integração via API – envio automatizado; (3) Planilhas e BI – módulo Análise com IA. O SIGPREO atua em conformidade com a Resolução ANEEL 1.000/2021 e Prodist, mantendo parceria com municípios nos 12 estados. Para credenciais ou integração, contate a Energisa na sua região.', categoria: 'Parcerias' },
  { id: '17', pergunta: 'O que é ESG e como o SIGPREO se relaciona?', resposta: 'ESG (Ambiental, Social, Governança) integra práticas sustentáveis. O SIGPREO contribui: (E) Ambiental – redução de emergências, prevenção de incêndios por vegetação; (S) Social – proteção de vidas, canal cidadão, educação; (G) Governança – transparência, conformidade com normas, rastreabilidade. Alinhado à Política ESG/ANEEL e Agenda 2030 (ODS 3, 7, 11, 13, 16).', categoria: 'ESG' },
  { id: '18', pergunta: 'O SIGPREO é acessível para pessoas com deficiência?', resposta: 'Sim. O SIGPREO segue WCAG 2.2, e-MAG e Lei nº 13.146/2015 (LBI). A plataforma permite navegação por teclado, suporte a leitores de tela, contraste adequado, foco visível e link para pular ao conteúdo principal. O app também é projetado para uso com tecnologias assistivas.', categoria: 'Acessibilidade' },
];

function buildShareUrl(platform: string, text: string, url: string) {
  const encoded = encodeURIComponent(`${text}\n${url}`);
  if (platform === 'whatsapp') return `https://wa.me/?text=${encoded}`;
  if (platform === 'facebook') return `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
  return url;
}

export function EducacaoPage() {
  const navigate = useNavigate();
  const [expandido, setExpandido] = useState<string | null>(FAQ[0]?.id ?? null);
  const appUrl = typeof window !== 'undefined' ? window.location.origin : '';

  const toggle = (id: string) => setExpandido((prev) => (prev === id ? null : id));

  const handleShare = (item: FaqItem, platform: string) => {
    const text = `${item.pergunta}\n\n${item.resposta}\n\n— SIGPREO / Energisa`;
    window.open(buildShareUrl(platform, text, `${appUrl}/mobile`), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-[600px] flex flex-col bg-white">
      <MobileHeader title="Dicas de segurança" subtitle="Perguntas frequentes • Rede elétrica e prevenção" onBack={() => navigate('/mobile')} />

      <div className="flex-1 overflow-y-auto px-5 py-5" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
        <div className="space-y-2">
          {FAQ.map((item) => {
            const aberto = expandido === item.id;
            return (
              <MobileCard key={item.id} padding="none">
                <button
                  onClick={() => toggle(item.id)}
                  className="w-full text-left px-5 py-4 flex items-start justify-between gap-3 min-h-[56px] active:bg-[#F8FAFC] transition-colors"
                >
                  <span className="font-semibold text-[#0F172A] text-[15px] leading-snug pr-2 flex-1">
                    {item.pergunta}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 text-[#64748B] transition-transform duration-200 ${
                      aberto ? 'rotate-180' : ''
                    }`}
                    strokeWidth={2.5}
                  />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-200 ease-out ${
                    aberto ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="px-5 pb-5 pt-0 border-t border-[#E2E8F0]">
                    {item.categoria && (
                      <span className="inline-block text-[12px] font-medium text-[#1E3A8A] bg-[#1E3A8A]/10 px-2.5 py-1 rounded-lg mb-3 mt-4">
                        {item.categoria}
                      </span>
                    )}
                    <p className="text-[15px] text-[#64748B] leading-relaxed whitespace-pre-line">
                      {item.resposta}
                    </p>
                    <div className="flex gap-2 mt-4">
                      <button
                        onClick={(e) => { e.stopPropagation(); handleShare(item, 'whatsapp'); }}
                        className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#25D366]/10 text-[#25D366] text-[14px] font-medium active:bg-[#25D366]/20 transition-colors min-h-[44px]"
                      >
                        <Share2 className="w-4 h-4 shrink-0" strokeWidth={2} />
                        WhatsApp
                      </button>
                      <button
                        onClick={(e) => { e.stopPropagation(); handleShare(item, 'facebook'); }}
                        className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1877F2]/10 text-[#1877F2] text-[14px] font-medium active:bg-[#1877F2]/20 transition-colors min-h-[44px]"
                      >
                        <Share2 className="w-4 h-4 shrink-0" strokeWidth={2} />
                        Facebook
                      </button>
                    </div>
                  </div>
                </div>
              </MobileCard>
            );
          })}
        </div>
      </div>
    </div>
  );
}
