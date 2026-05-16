import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';
import { Landmark, ArrowRight, AlertCircle, User, ShieldCheck } from 'lucide-react';

export default function Login() {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [loginType, setLoginType] = useState<'user' | 'admin'>('user');
  
  const auth = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await api.post('/auth/login', { identifier, password });
      auth?.login(response.data.user, response.data.token);
      
      if (response.data.user.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/dashboard');
      }
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to login. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-indigo-50 via-white to-purple-50 overflow-hidden relative">
      {/* Decorative circles */}
      <div className="absolute top-[-10%] left-[-10%] w-72 h-72 bg-indigo-200/30 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-purple-200/30 rounded-full blur-3xl animate-float delay-300" />

      <div className="max-w-md w-full glass-card p-8 space-y-8 animate-fade-in relative z-10">
        <div className="text-center">
          <div className="mx-auto bg-indigo-600 text-white p-3 rounded-2xl shadow-lg shadow-indigo-200 w-16 h-16 flex items-center justify-center mb-4 transition-transform hover:scale-105 animate-float">
            <Landmark size={32} />
          </div>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Welcome back</h2>
          <p className="mt-2 text-sm text-slate-500">
            Select your account type to continue
          </p>
        </div>

        {/* Login Type Toggle */}
        <div className="flex p-1 bg-slate-100/50 backdrop-blur-sm rounded-xl mb-6">
          <button 
            onClick={() => setLoginType('user')}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-semibold rounded-lg transition-all duration-300 ${
              loginType === 'user' 
              ? 'bg-white shadow-md text-indigo-600 scale-[1.02]' 
              : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <User size={18} />
            User Login
          </button>
          <button 
            onClick={() => setLoginType('admin')}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-semibold rounded-lg transition-all duration-300 ${
              loginType === 'admin' 
              ? 'bg-white shadow-md text-indigo-600 scale-[1.02]' 
              : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <ShieldCheck size={18} />
            Admin Access
          </button>
        </div>

        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-md flex items-start gap-3 animate-in fade-in slide-in-from-top-2">
            <AlertCircle className="text-red-500 mt-0.5 shrink-0" size={18} />
            <p className="text-sm text-red-700">{error}</p>
          </div>
        )}

        <form className="space-y-6" onSubmit={handleLogin}>
          <div className="animate-fade-in delay-100">
            <label className="block text-sm font-medium text-slate-700 mb-1">
              {loginType === 'admin' ? 'Email Address' : 'CNIC Number / Email'}
            </label>
            <input
              type="text"
              required
              className="input-field"
              placeholder={loginType === 'admin' ? "admin@loan.com" : "42101-1234567-1"}
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
            />
          </div>

          <div className="animate-fade-in delay-200">
            <div className="flex justify-between items-center mb-1">
              <label className="block text-sm font-medium text-slate-700">Password</label>
              <Link 
                to="/forgot-password"
                className="text-xs text-indigo-600 hover:text-indigo-500 font-medium underline underline-offset-4 decoration-indigo-200"
              >
                Forgot password?
              </Link>
            </div>
            <input
              type="password"
              required
              className="input-field"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full btn-primary flex justify-center items-center gap-2 py-3.5 transition-all animate-fade-in delay-300 ${
              loginType === 'admin' ? 'bg-slate-900 hover:bg-slate-800 shadow-slate-200' : ''
            }`}
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Signing in...
              </span>
            ) : (
              <>
                Sign in as {loginType === 'admin' ? 'Admin' : 'User'}
                <ArrowRight size={18} />
              </>
            )}
          </button>
        </form>

        <div className="text-center animate-fade-in delay-300">
          <p className="text-sm text-slate-500">
            Don't have an account?{' '}
            <Link to="/signup" className="font-semibold text-indigo-600 hover:text-indigo-500 transition-colors">
              Sign up for free
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
