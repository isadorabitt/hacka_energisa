import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from './AuthContext';

export function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao fazer login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">
      <div className="w-full max-w-sm">
        <div className="bg-white border border-slate-200 rounded-lg shadow-sm p-6">
          <div className="text-center mb-6">
            <img src="/logo.png" alt="SIGPREO" className="mx-auto h-24 w-auto max-w-[220px] object-contain mb-1" />
            <p className="text-slate-500 text-xs">Plataforma Rede Sentinela</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-base"
                placeholder="seu@email.com"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#0F172A] mb-1">Senha</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-base"
                required
              />
            </div>
            {error && (
              <p className="text-sm text-red-600 bg-red-50 px-2 py-1 rounded">{error}</p>
            )}
            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary py-2 disabled:opacity-60"
            >
              {loading ? 'Entrando...' : 'Entrar'}
            </button>
          </form>

          <p className="mt-4 text-center text-xs text-[#64748B]">
            Demo: admin@sigpreo.com.br / Energisa2025!
          </p>
          <div className="mt-3 flex flex-col sm:flex-row gap-2 justify-center items-center text-center">
            <Link to="/denuncia" className="text-sm text-[#2563EB] hover:text-[#1E3A8A] w-full sm:w-auto">
              Canal Comunitário – Fazer denúncia
            </Link>
            <span className="hidden sm:inline text-[#E2E8F0]">•</span>
            <Link to="/mobile" className="text-sm text-[#2563EB] hover:text-[#1E3A8A] w-full sm:w-auto">
              App mobile
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
