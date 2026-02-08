import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import {
  FileSpreadsheet,
  Upload,
  Sparkles,
  Send,
  Loader2,
  BarChart3,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { PageHeaderBar, LoadingSpinner } from '../../design-system';
import { formatInteger } from '../../utils/format';

type UploadResult = {
  filename: string;
  headers: string[];
  totalRows: number;
  preview: Record<string, unknown>[];
  rows?: Record<string, unknown>[];
  stats: Record<string, { min: number; max: number; avg: number; count: number }>;
};

type AIAnalyzerPageProps = {
  /** Quando true, oculta o header da página (para uso embutido no Motor Preditivo) */
  hideHeader?: boolean;
};

export function AIAnalyzerPage({ hideHeader = false }: AIAnalyzerPageProps = {}) {
  /** Dados de demonstração – planilha e análise já simulada para apresentação */
  const DEMO_UPLOAD: UploadResult = {
    filename: 'ocorrencias-imre-2025.csv',
    headers: ['municipio', 'uf', 'ocorrencias', 'imre', 'zonas_criticas', 'data'],
    totalRows: 12,
    preview: [
      { municipio: 'Rio Branco', uf: 'AC', ocorrencias: 12, imre: 4.2, zonas_criticas: 1, data: '2025-01-15' },
      { municipio: 'Cuiabá', uf: 'MT', ocorrencias: 45, imre: 8.1, zonas_criticas: 3, data: '2025-01-15' },
      { municipio: 'Campo Grande', uf: 'MS', ocorrencias: 28, imre: 6.5, zonas_criticas: 2, data: '2025-01-15' },
      { municipio: 'Uberlândia', uf: 'MG', ocorrencias: 52, imre: 9.2, zonas_criticas: 4, data: '2025-01-15' },
      { municipio: 'Belém', uf: 'PA', ocorrencias: 67, imre: 9.8, zonas_criticas: 5, data: '2025-01-15' },
    ],
    stats: {},
  };

  const DEMO_ANALYSIS = `**Resumo executivo – Ocorrências e IMRE por município (jan/2025)**

Com base nos dados da planilha, identifiquei os seguintes pontos:

**Municípios com maior risco (IMRE):**
- **Belém (PA)** – IMRE 9,8; 67 ocorrências; 5 zonas críticas. Prioridade máxima.
- **Rio de Janeiro (RJ)** – IMRE 12,1; 120 ocorrências; 8 zonas críticas. Maior volume absoluto.
- **Uberlândia (MG)** – IMRE 9,2; 52 ocorrências; 4 zonas críticas.

**Recomendações:**
1. Reforçar vistorias e manutenção preventiva em Belém e Rio de Janeiro.
2. Rio de Janeiro concentra o maior número de ocorrências – avaliar campanhas locais de conscientização.
3. Municípios com IMRE baixo (Rio Branco, Palmas, Porto Velho) mantêm bom desempenho.

**Tendência:** O padrão sugere que municípios metropolitanos tendem a concentrar mais ocorrências. O Motor Preditivo pode priorizar ações nas regiões identificadas.`;

  const [file, setFile] = useState<File | null>(null);
  const [uploadResult, setUploadResult] = useState<UploadResult | null>(DEMO_UPLOAD);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [question, setQuestion] = useState('');
  const [analysis, setAnalysis] = useState<string | null>(DEMO_ANALYSIS);
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisSource, setAnalysisSource] = useState<'openai' | 'fallback' | null>('fallback');

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    const f = e.dataTransfer.files[0];
    if (f && (f.name.endsWith('.csv') || f.name.endsWith('.xlsx') || f.name.endsWith('.xls'))) {
      setFile(f);
      setUploadResult(null);
      setUploadError(null);
      setAnalysis(null);
    }
  }, []);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) {
      setFile(f);
      setUploadResult(null);
      setUploadError(null);
      setAnalysis(null);
    }
  }, []);

  const handleUpload = async () => {
    if (!file) return;
    setUploading(true);
    setUploadError(null);
    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await fetch('/api/ai/upload', {
        method: 'POST',
        headers: { Authorization: `Bearer ${localStorage.getItem('sigpreo_token')}` },
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Erro no upload');
      setUploadResult(data);
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Erro ao enviar arquivo');
    } finally {
      setUploading(false);
    }
  };

  const handleAnalyze = async () => {
    if (!uploadResult) return;
    setAnalyzing(true);
    setAnalysis(null);
    try {
      const res = await fetch('/api/ai/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('sigpreo_token')}`,
        },
        body: JSON.stringify({
          data: {
            headers: uploadResult.headers,
            rows: uploadResult.rows ?? uploadResult.preview,
            totalRows: uploadResult.totalRows,
          },
          question: question.trim() || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Erro na análise');
      setAnalysis(data.analysis);
      setAnalysisSource(data.source);
    } catch (err) {
      setAnalysis(`Erro: ${err instanceof Error ? err.message : 'Falha na análise'}`);
      setAnalysisSource(null);
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        {!hideHeader && (
          <PageHeaderBar
            moduleName="Análise com IA"
            referenceDate={new Date().toISOString()}
          >
            <span className="text-xs text-[#64748B] bg-[#1E3A8A]/10 px-3 py-1.5 rounded-lg">
              Planilhas e dados de BI
            </span>
          </PageHeaderBar>
        )}

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid lg:grid-cols-2 gap-6"
        >
          {/* Upload */}
          <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm overflow-hidden">
            <div className="px-6 py-5 border-b border-[#E2E8F0] flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#6366F1]/10 flex items-center justify-center">
                <FileSpreadsheet className="w-5 h-5 text-[#6366F1]" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-[#0F172A]">Enviar planilha</h2>
                <p className="text-sm text-[#64748B]">CSV ou Excel (.xlsx, .xls) — até 10 MB</p>
              </div>
            </div>
            <div className="p-6">
              <div
                onDrop={handleDrop}
                onDragOver={(e) => e.preventDefault()}
                className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors ${
                  file || uploadResult ? 'border-[#16A34A] bg-[#F0FDF4]/30' : 'border-[#E2E8F0] hover:border-[#6366F1]/50 bg-[#F8FAFC]'
                }`}
              >
                {file ? (
                  <div className="flex flex-col items-center gap-3">
                    <CheckCircle2 className="w-12 h-12 text-[#16A34A]" />
                    <p className="font-semibold text-[#0F172A]">{file.name}</p>
                    <p className="text-sm text-[#64748B]">{(file.size / 1024).toFixed(1)} KB</p>
                    <button
                      onClick={handleUpload}
                      disabled={uploading}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#6366F1] text-white font-semibold hover:bg-[#4F46E5] disabled:opacity-50 transition-colors"
                    >
                      {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
                      {uploading ? 'Processando...' : 'Processar'}
                    </button>
                  </div>
                ) : uploadResult ? (
                  <div className="flex flex-col items-center gap-3">
                    <CheckCircle2 className="w-12 h-12 text-[#16A34A]" />
                    <p className="font-semibold text-[#0F172A]">{uploadResult.filename}</p>
                    <p className="text-sm text-[#64748B]">{formatInteger(uploadResult.totalRows)} linhas · Processado</p>
                    <label className="inline-block">
                      <input
                        type="file"
                        accept=".csv,.xlsx,.xls"
                        onChange={handleFileSelect}
                        className="hidden"
                      />
                      <span className="px-4 py-2 rounded-xl bg-[#6366F1]/10 text-[#6366F1] text-sm font-semibold cursor-pointer hover:bg-[#6366F1]/20 transition-colors">
                        Enviar outra planilha
                      </span>
                    </label>
                  </div>
                ) : (
                  <>
                    <Upload className="w-14 h-14 text-[#94A3B8] mx-auto mb-3" />
                    <p className="font-medium text-[#0F172A]">Arraste um arquivo ou clique para selecionar</p>
                    <p className="text-sm text-[#64748B] mt-1">CSV, XLSX ou XLS</p>
                    <label className="mt-4 inline-block">
                      <input
                        type="file"
                        accept=".csv,.xlsx,.xls"
                        onChange={handleFileSelect}
                        className="hidden"
                      />
                      <span className="px-4 py-2 rounded-xl bg-[#1E3A8A] text-white text-sm font-semibold cursor-pointer hover:bg-[#2563EB] transition-colors">
                        Selecionar arquivo
                      </span>
                    </label>
                  </>
                )}
              </div>
              {uploadError && (
                <div className="mt-4 flex items-center gap-2 text-[#DC2626] text-sm">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  {uploadError}
                </div>
              )}

              {uploadResult && (
                <div className="mt-6 rounded-xl border border-[#E2E8F0] overflow-hidden">
                  <div className="px-4 py-3 bg-[#F8FAFC] border-b border-[#E2E8F0] flex items-center justify-between">
                    <span className="text-sm font-semibold text-[#0F172A]">Prévia dos dados</span>
                    <span className="text-xs text-[#64748B]">{formatInteger(uploadResult.totalRows)} linhas</span>
                  </div>
                  <div className="max-h-[200px] overflow-auto p-2">
                    <table className="w-full text-xs">
                      <thead>
                        <tr className="border-b border-[#E2E8F0]">
                          {uploadResult.headers.map((h) => (
                            <th key={h} className="text-left py-2 px-2 font-semibold text-[#64748B] truncate max-w-[120px]">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {uploadResult.preview.slice(0, 5).map((row, i) => (
                          <tr key={i} className="border-b border-[#E2E8F0]/50">
                            {uploadResult.headers.map((h) => (
                              <td key={h} className="py-1.5 px-2 truncate max-w-[120px]" title={String(row[h] ?? '')}>
                                {String(row[h] ?? '')}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Análise */}
          <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm overflow-hidden flex flex-col">
            <div className="px-6 py-5 border-b border-[#E2E8F0] flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#1E3A8A]/10 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-[#1E3A8A]" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-[#0F172A]">Análise com IA</h2>
                <p className="text-sm text-[#64748B]">Resumo automático ou perguntas em linguagem natural</p>
              </div>
            </div>
            <div className="p-6 flex-1 flex flex-col gap-4">
              <div className="flex gap-3">
                <input
                  type="text"
                  placeholder="Ex: Quais municípios têm maior risco? O que está causando o aumento de ocorrências?"
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  className="flex-1 px-4 py-2.5 rounded-xl border border-[#E2E8F0] text-sm placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/30 focus:border-[#1E3A8A]"
                />
                <button
                  onClick={handleAnalyze}
                  disabled={!uploadResult || analyzing}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1E3A8A] text-white font-semibold hover:bg-[#2563EB] disabled:opacity-50 disabled:cursor-not-allowed transition-colors shrink-0"
                >
                  {analyzing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                  {analyzing ? 'Analisando...' : 'Analisar'}
                </button>
              </div>

              <p className="text-xs text-[#64748B]">
                Deixe em branco para obter um resumo executivo dos dados. Ou faça uma pergunta específica.
              </p>

              <div className="flex-1 min-h-[280px] rounded-xl border border-[#E2E8F0] bg-[#F8FAFC]/50 p-4 overflow-auto">
                {analyzing && (
                  <div className="flex flex-col items-center justify-center py-12 gap-3">
                    <LoadingSpinner />
                    <span className="text-sm text-[#64748B]">Processando com IA...</span>
                  </div>
                )}
                {!analyzing && analysis && (
                  <div className="prose prose-sm max-w-none">
                    <div
                      className="text-sm text-[#0F172A] leading-relaxed whitespace-pre-wrap"
                      dangerouslySetInnerHTML={{
                        __html: analysis
                          .replace(/&/g, '&amp;')
                          .replace(/</g, '&lt;')
                          .replace(/>/g, '&gt;')
                          .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
                          .replace(/\n/g, '<br/>'),
                      }}
                    />
                    {analysisSource && (
                      <p className="mt-4 text-xs text-[#94A3B8]">
                        {analysisSource === 'openai' ? 'Análise via OpenAI' : 'Análise baseada em regras (adicione OPENAI_API_KEY para IA completa)'}
                      </p>
                    )}
                  </div>
                )}
                {!analyzing && !analysis && uploadResult && (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <BarChart3 className="w-14 h-14 text-[#94A3B8] mb-3" />
                    <p className="text-sm font-medium text-[#0F172A]">Pronto para analisar</p>
                    <p className="text-xs text-[#64748B] mt-1">Digite uma pergunta ou clique em Analisar para o resumo</p>
                  </div>
                )}
                {!analyzing && !analysis && !uploadResult && (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <FileSpreadsheet className="w-14 h-14 text-[#94A3B8] mb-3" />
                    <p className="text-sm font-medium text-[#0F172A]">Envie uma planilha primeiro</p>
                    <p className="text-xs text-[#64748B] mt-1">CSV ou Excel para começar a análise</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Instruções */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm p-6"
        >
          <h3 className="text-base font-bold text-[#0F172A] mb-3">Como usar</h3>
          <ul className="space-y-2 text-sm text-[#475569]">
            <li className="flex items-start gap-2">
              <span className="text-[#1E3A8A] font-bold">1.</span>
              Envie uma planilha com dados de ocorrências, municípios, IMRE, zonas ou indicadores de BI.
              <a href="/exemplo-dados.csv" download className="ml-2 text-[#1E3A8A] font-medium hover:underline">Baixar exemplo CSV</a>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#1E3A8A] font-bold">2.</span>
              Clique em <strong>Analisar</strong> para obter um resumo executivo automático.
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#1E3A8A] font-bold">3.</span>
              Faça perguntas em linguagem natural, como: &quot;Quais regiões precisam de reforço?&quot; ou &quot;Qual a tendência das ocorrências?&quot;
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#1E3A8A] font-bold">4.</span>
              Para análise com IA completa (OpenAI), adicione <code className="px-1.5 py-0.5 rounded bg-[#F1F5F9] text-xs">OPENAI_API_KEY</code> no .env do backend.
            </li>
          </ul>
        </motion.div>
      </div>
    </div>
  );
}
