import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Brain,
  Map,
  BarChart3,
  AlertTriangle,
  MessageSquare,
  Smartphone,
  ArrowRight,
  Zap,
  Shield,
  Users,
  Building2,
  Handshake,
  Leaf,
  ShieldCheck,
  Accessibility,
} from 'lucide-react';
import { PageHeaderBar } from '../../design-system';

const FLOW_STEPS = [
  { icon: BarChart3, label: 'Dashboard', desc: 'Visão geral e variação', color: 'from-[#1E3A8A] to-[#2563EB]' },
  { icon: Map, label: 'Mapa', desc: 'Onde está o problema', color: 'from-[#1E3A8A] to-[#3B82F6]' },
  { icon: Brain, label: 'Motor Preditivo', desc: 'IMRE + Análise com IA', color: 'from-[#1E3A8A] to-[#2563EB]' },
  { icon: AlertTriangle, label: 'Riscos', desc: 'Top zonas e vetores', color: 'from-[#EA580C] to-[#F59E0B]' },
  { icon: MessageSquare, label: 'Denúncias', desc: 'Ordens de serviço', color: 'from-[#1E3A8A] to-[#2563EB]' },
  { icon: Smartphone, label: 'App', desc: 'Canal cidadão', color: 'from-[#6366F1] to-[#7C3AED]' },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.05 },
  },
};

const item = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0 },
};

export function InicioPage() {
  useEffect(() => {
    const hash = window.location.hash;
    if (hash === '#parcerias') document.getElementById('parcerias')?.scrollIntoView({ behavior: 'smooth' });
    if (hash === '#esg') document.getElementById('esg')?.scrollIntoView({ behavior: 'smooth' });
    if (hash === '#acessibilidade') document.getElementById('acessibilidade')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <PageHeaderBar
          moduleName="Início"
          referenceDate={new Date().toISOString()}
        />

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="space-y-8 sm:space-y-10"
        >
          {/* Hero — impacto em vidas */}
          <motion.section
            variants={item}
            className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#1E3A8A] via-[#1E40AF] to-[#1E3A8A] p-8 sm:p-12 shadow-xl shadow-[#1E3A8A]/20"
          >
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(255,255,255,0.1)_0%,_transparent_50%)]" />
            <div className="relative flex flex-col sm:flex-row sm:items-center sm:justify-between gap-8">
              <div>
                <span className="text-white/80 text-sm font-medium mb-3 block">SIGPREO · Energisa</span>
                <h1 className="text-2xl sm:text-4xl font-bold text-white tracking-tight mb-4">
                  Protegendo vidas através da energia
                </h1>
                <p className="text-white/90 text-base sm:text-lg max-w-[480px] leading-relaxed">
                  Manutenção preventiva e vistoria <strong className="text-white">antes</strong> do acidente. 
                  Priorizamos onde agir na rede — milhares de famílias mais seguras nos 12 estados.
                </p>
                <div className="flex flex-wrap gap-6 mt-6">
                  <div className="flex items-center gap-2 text-white/90">
                    <Shield className="w-5 h-5 text-[#4ADE80]" />
                    <span className="text-sm font-medium">Prevenção que salva</span>
                  </div>
                  <div className="flex items-center gap-2 text-white/90">
                    <Users className="w-5 h-5 text-[#60A5FA]" />
                    <span className="text-sm font-medium">Impacto em milhares</span>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4 sm:gap-5 shrink-0">
                <div className="bg-white/10 backdrop-blur rounded-xl px-5 py-4 text-center">
                  <p className="text-2xl sm:text-3xl font-bold text-white tabular-nums">12</p>
                  <p className="text-xs text-white/80 mt-0.5">estados</p>
                </div>
                <div className="bg-white/10 backdrop-blur rounded-xl px-5 py-4 text-center">
                  <p className="text-2xl sm:text-3xl font-bold text-white tabular-nums">224</p>
                  <p className="text-xs text-white/80 mt-0.5">setores</p>
                </div>
                <div className="bg-white/10 backdrop-blur rounded-xl px-5 py-4 text-center">
                  <p className="text-2xl sm:text-3xl font-bold text-white tabular-nums">-30%</p>
                  <p className="text-xs text-white/80 mt-0.5">acionamentos</p>
                </div>
              </div>
            </div>
          </motion.section>

          {/* O que é o SIGPREO — compacto */}
          <motion.section
            variants={item}
            className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm overflow-hidden"
          >
            <div className="px-6 sm:px-8 py-6 sm:py-8">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-[#1E3A8A]/10 flex items-center justify-center shrink-0">
                  <Brain className="w-6 h-6 text-[#1E3A8A]" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-[#0F172A] mb-1">O que é o SIGPREO?</h2>
                  <p className="text-[#64748B] text-sm">Sistema Integrado de Gestão Preditiva</p>
                </div>
              </div>
              <p className="text-[#475569] text-sm leading-relaxed mb-6 max-w-[700px]">
                Ocorrências, zonas de risco e denúncias em um só lugar. O <strong className="text-[#0F172A]">Motor Preditivo (IMRE)</strong> ranqueia municípios por risco elétrico — manutenção e vistoria vão para onde mais importa.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] px-4 py-3">
                  <BarChart3 className="w-5 h-5 text-[#1E3A8A]" />
                  <span className="text-sm font-medium text-[#0F172A]">Tempo real</span>
                </div>
                <div className="flex items-center gap-2 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] px-4 py-3">
                  <MessageSquare className="w-5 h-5 text-[#1E3A8A]" />
                  <span className="text-sm font-medium text-[#0F172A]">Canal cidadão</span>
                </div>
              </div>
            </div>
          </motion.section>

          {/* Fluxo do sistema — destaque, visual */}
          <motion.section
            variants={item}
            className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm overflow-hidden"
          >
            <div className="px-6 sm:px-8 py-6 sm:py-8">
              <h2 className="text-xl font-bold text-[#0F172A] mb-1">Fluxo do sistema</h2>
              <p className="text-[#64748B] text-sm mb-6">Do diagnóstico à ação em campo</p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {FLOW_STEPS.map((step, i) => {
                  const Icon = step.icon;
                  return (
                    <div
                      key={step.label}
                      className="group flex items-center gap-4 p-4 rounded-xl border border-[#E2E8F0] hover:border-[#1E3A8A]/30 hover:bg-[#F8FAFC] transition-all duration-200"
                    >
                      <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center shrink-0 shadow-sm`}>
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold text-[#0F172A]">{step.label}</p>
                        <p className="text-xs text-[#64748B] mt-0.5">{step.desc}</p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#CBD5E1] shrink-0 group-hover:text-[#1E3A8A] transition-all" />
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.section>

          {/* Parcerias — compacto */}
          <motion.section
            id="parcerias"
            variants={item}
            className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm overflow-hidden scroll-mt-6"
          >
            <div className="px-6 sm:px-8 py-6 sm:py-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-[#16A34A]/10 flex items-center justify-center shrink-0">
                  <Handshake className="w-6 h-6 text-[#16A34A]" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-[#0F172A] mb-1">Parcerias e órgãos públicos</h2>
                  <p className="text-[#64748B] text-sm">Portal web, API, planilhas ou protocolo consolidado</p>
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="rounded-xl border border-[#E2E8F0] p-5 bg-[#F8FAFC]/50">
                  <div className="flex items-center gap-3 mb-2">
                    <Building2 className="w-5 h-5 text-[#1E3A8A]" />
                    <h3 className="font-semibold text-[#0F172A]">Formas de integração</h3>
                  </div>
                  <ul className="space-y-1.5 text-sm text-[#475569]">
                    <li>• Portal web com credenciais institucionais</li>
                    <li>• API para envio automatizado</li>
                    <li>• Planilhas via Análise com IA (Motor Preditivo)</li>
                    <li>• Protocolo consolidado por registro</li>
                  </ul>
                </div>
                <div className="rounded-xl border border-[#E2E8F0] p-5 bg-[#EFF6FF]/30">
                  <div className="flex items-center gap-3 mb-2">
                    <Handshake className="w-5 h-5 text-[#1E3A8A]" />
                    <h3 className="font-semibold text-[#0F172A]">Alinhamento</h3>
                  </div>
                  <ul className="space-y-1.5 text-sm text-[#475569]">
                    <li>• Dados IMRE por município</li>
                    <li>• Protocolos e ordens no fluxo operacional</li>
                    <li>• Transparência e selo de zona segura</li>
                  </ul>
                </div>
              </div>
            </div>
          </motion.section>

          {/* ESG — cards compactos */}
          <motion.section
            id="esg"
            variants={item}
            className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm overflow-hidden scroll-mt-6"
          >
            <div className="px-6 sm:px-8 py-6 sm:py-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-[#059669]/10 flex items-center justify-center shrink-0">
                  <Leaf className="w-6 h-6 text-[#059669]" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-[#0F172A] mb-1">Compromisso ESG</h2>
                  <p className="text-[#64748B] text-sm">Política ESG/ANEEL · Agenda 2030 (ODS)</p>
                </div>
              </div>
              <div className="grid sm:grid-cols-3 gap-4">
                <div className="rounded-xl border border-[#E2E8F0] p-5 bg-[#ECFDF5]/30">
                  <div className="flex items-center gap-3 mb-3">
                    <Leaf className="w-5 h-5 text-[#059669]" />
                    <h3 className="font-semibold text-[#0F172A]">Ambiental</h3>
                  </div>
                  <p className="text-sm text-[#475569]">Redução de emergências, prevenção de incêndios, manutenção preditiva. ODS 7, 13.</p>
                </div>
                <div className="rounded-xl border border-[#E2E8F0] p-5 bg-[#EFF6FF]/30">
                  <div className="flex items-center gap-3 mb-3">
                    <Users className="w-5 h-5 text-[#1E3A8A]" />
                    <h3 className="font-semibold text-[#0F172A]">Social</h3>
                  </div>
                  <p className="text-sm text-[#475569]">Proteção de vidas, canal cidadão, educação e parcerias. ODS 3, 11.</p>
                </div>
                <div className="rounded-xl border border-[#E2E8F0] p-5 bg-[#F8FAFC]">
                  <div className="flex items-center gap-3 mb-3">
                    <ShieldCheck className="w-5 h-5 text-[#1E3A8A]" />
                    <h3 className="font-semibold text-[#0F172A]">Governança</h3>
                  </div>
                  <p className="text-sm text-[#475569]">Transparência, ANEEL/Prodist/NR, rastreabilidade. ODS 16.</p>
                </div>
              </div>
            </div>
          </motion.section>

          {/* Acessibilidade — uma linha */}
          <motion.section
            id="acessibilidade"
            variants={item}
            className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm overflow-hidden scroll-mt-6"
          >
            <div className="px-6 sm:px-8 py-6 sm:py-8">
              <div className="flex items-center gap-4 flex-wrap">
                <div className="w-12 h-12 rounded-2xl bg-[#6366F1]/10 flex items-center justify-center shrink-0">
                  <Accessibility className="w-6 h-6 text-[#6366F1]" aria-hidden />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-[#0F172A] mb-0.5">Acessibilidade</h2>
                  <p className="text-sm text-[#64748B]">WCAG · e-MAG · Lei Brasileira de Inclusão</p>
                </div>
                <div className="flex flex-wrap gap-3 ml-auto">
                  <span className="text-xs px-3 py-1.5 rounded-lg bg-[#F8FAFC] text-[#475569]">Teclado</span>
                  <span className="text-xs px-3 py-1.5 rounded-lg bg-[#F8FAFC] text-[#475569]">Leitores de tela</span>
                  <span className="text-xs px-3 py-1.5 rounded-lg bg-[#F8FAFC] text-[#475569]">Contraste</span>
                  <span className="text-xs px-3 py-1.5 rounded-lg bg-[#F8FAFC] text-[#475569]">Skip link</span>
                </div>
              </div>
            </div>
          </motion.section>

          {/* CTA */}
          <motion.section
            variants={item}
            className="rounded-2xl bg-gradient-to-br from-[#1E3A8A]/5 via-white to-[#16A34A]/5 border border-[#E2E8F0] p-6 sm:p-8"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
              <div>
                <h2 className="text-lg font-bold text-[#0F172A] mb-1">Cada decisão conta</h2>
                <p className="text-[#64748B] text-sm">Veja onde o IMRE está salvando vidas — e onde precisamos agir agora.</p>
              </div>
              <Link
                to="/dashboard"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#1E3A8A] text-white font-semibold hover:bg-[#2563EB] active:scale-[0.98] transition-all duration-200 shadow-lg shadow-[#1E3A8A]/25 hover:shadow-xl hover:shadow-[#1E3A8A]/30 min-h-[48px] min-w-[48px] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A] focus:ring-offset-2"
              >
                <Zap className="w-5 h-5" />
                Ir para o Dashboard
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.section>
        </motion.div>
      </div>
    </div>
  );
}
