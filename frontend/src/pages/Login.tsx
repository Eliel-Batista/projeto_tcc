import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { useAuthStore } from '@/stores/authStore';

interface FormErrors {
  email?: string;
  password?: string;
  submit?: string;
}

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const { login, loading, error, clearError, isAuthenticated } = useAuthStore();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState({ email: false, password: false });

  useEffect(() => {
    if (isAuthenticated) navigate('/dashboard', { replace: true });
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    if (error && errors.submit) {
      clearError();
      setErrors((prev) => ({ ...prev, submit: undefined }));
    }
  }, [email, password, error, errors.submit, clearError]);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    if (!email) newErrors.email = 'Email é obrigatório';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) newErrors.email = 'Email inválido';
    if (!password) newErrors.password = 'Senha é obrigatória';
    else if (password.length < 8) newErrors.password = 'Senha deve ter pelo menos 8 caracteres';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleBlur = (field: 'email' | 'password') => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const newErrors: FormErrors = { ...errors };
    if (field === 'email') {
      if (!email) newErrors.email = 'Email é obrigatório';
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) newErrors.email = 'Email inválido';
      else delete newErrors.email;
    } else {
      if (!password) newErrors.password = 'Senha é obrigatória';
      else if (password.length < 8) newErrors.password = 'Senha deve ter pelo menos 8 caracteres';
      else delete newErrors.password;
    }
    setErrors(newErrors);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    try {
      await login(email, password);
      navigate('/dashboard', { replace: true });
    } catch (err: any) {
      setErrors((prev) => ({ ...prev, submit: error || 'Erro ao fazer login' }));
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2">
      <div className="bg-white flex items-center justify-center p-8">
        <div className="w-full max-w-lg">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 rounded-lg flex items-center justify-center bg-[var(--brand-bg)]">
              <svg width="34" height="34" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2v2" stroke="#7852EA" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M12 20v2" stroke="#7852EA" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M4.93 4.93l1.41 1.41" stroke="#7852EA" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M17.66 17.66l1.41 1.41" stroke="#7852EA" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M2 12h2" stroke="#7852EA" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M20 12h2" stroke="#7852EA" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M4.93 19.07l1.41-1.41" stroke="#7852EA" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M17.66 6.34l1.41-1.41" stroke="#7852EA" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <circle cx="12" cy="12" r="3" stroke="#7852EA" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-gray-900">SIAOA</h1>
              <p className="text-sm text-gray-500">Sistema de Orientações Acadêmicas</p>
            </div>
          </div>

          {errors.submit && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded text-red-700 text-sm">
              {errors.submit}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">E-Mail</label>
              <div className="relative">
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onBlur={() => handleBlur('email')}
                  className={`w-full pr-12 px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-colors ${
                    touched.email && errors.email ? 'border-red-500 focus:ring-red-500' : 'border-gray-200 focus:ring-[var(--brand-purple)]'
                  }`}
                  placeholder="alex@email.com"
                  disabled={loading}
                />
                <div className="absolute right-2 top-1/2 -translate-y-1/2">
                  <div className="w-10 h-10 bg-[var(--brand-purple)] rounded-md flex items-center justify-center text-white">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M3 8l9 6 9-6" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </div>
              </div>
              {touched.email && errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">Senha</label>
              <div className="relative">
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onBlur={() => handleBlur('password')}
                  className={`w-full pr-12 px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-colors ${
                    touched.password && errors.password ? 'border-red-500 focus:ring-red-500' : 'border-gray-200 focus:ring-[var(--brand-purple)]'
                  }`}
                  placeholder="Insira sua senha"
                  disabled={loading}
                />
                <div className="absolute right-2 top-1/2 -translate-y-1/2">
                  <div className="w-10 h-10 bg-[var(--brand-purple)] rounded-md flex items-center justify-center text-white">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 15v2" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      <rect x="4" y="8" width="16" height="8" rx="2" stroke="white" strokeWidth="1.5"/>
                    </svg>
                  </div>
                </div>
              </div>
              {touched.password && errors.password && <p className="mt-1 text-sm text-red-600">{errors.password}</p>}
            </div>

            <Button type="submit" className="w-full bg-[var(--brand-purple)] hover:brightness-90 text-white py-3" disabled={loading}>
              {loading ? 'Entrando...' : 'Login'}
            </Button>
          </form>

          <div className="mt-6 flex items-center gap-3">
            <hr className="flex-1 border-gray-200" />
            <span className="text-sm text-gray-400">OR</span>
            <hr className="flex-1 border-gray-200" />
          </div>

          <div className="mt-4">
            <a href="/register">
              <Button variant="secondary" className="w-full border-[var(--brand-purple)] text-[var(--brand-purple)] bg-white py-3">Cadastre-se</Button>
            </a>
          </div>
        </div>
      </div>

      <div className="hidden md:flex items-center justify-center bg-gray-100 p-12">
        <div className="max-w-2xl text-center px-8">
          <h2 className="text-4xl md:text-6xl font-extrabold text-[var(--brand-purple)] mb-4">Seja bem-vindo ao SIAOA</h2>
          <p className="text-lg text-gray-600">Sistema de Informação e Acompanhamento de Orientações Acadêmicas</p>
        </div>
      </div>
    </div>
  );
};
