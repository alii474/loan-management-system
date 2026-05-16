import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { Lock, CheckCircle, AlertCircle, ArrowLeft } from 'lucide-react';
import api from '../services/api';

export default function ResetPassword() {
  const [searchParams] = useSearchParams();
  const [token, setToken] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [verifying, setVerifying] = useState(true);
  const [validToken, setValidToken] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  
  const navigate = useNavigate();

  useEffect(() => {
    const tokenFromUrl = searchParams.get('token');
    if (!tokenFromUrl) {
      setError('Reset token is missing');
      setVerifying(false);
      return;
    }

    setToken(tokenFromUrl);
    verifyToken(tokenFromUrl);
  }, [searchParams]);

  const verifyToken = async (tokenToVerify: string) => {
    try {
      const response = await api.get(`/password-reset/verify?token=${tokenToVerify}`);
      if (response.data.valid) {
        setValidToken(true);
      } else {
        setError('Invalid or expired reset token');
      }
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to verify reset token');
    } finally {
      setVerifying(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (newPassword.length < 6) {
      setError('Password must be at least 6 characters long');
      return;
    }

    setLoading(true);

    try {
      await api.post('/password-reset/reset', {
        token,
        newPassword
      });

      setSuccess(true);
      setTimeout(() => {
        navigate('/login');
      }, 3000);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to reset password');
    } finally {
      setLoading(false);
    }
  };

  if (verifying) {
    return (
      <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-indigo-50 via-white to-purple-50 overflow-hidden relative">
        <div className="max-w-md w-full glass-card p-8 space-y-8 animate-fade-in relative z-10">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin mx-auto mb-4"></div>
            <h2 className="text-2xl font-bold text-slate-900">Verifying reset link...</h2>
          </div>
        </div>
      </div>
    );
  }

  if (!validToken || error) {
    return (
      <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-indigo-50 via-white to-purple-50 overflow-hidden relative">
        <div className="max-w-md w-full glass-card p-8 space-y-8 animate-fade-in relative z-10">
          <div className="text-center">
            <div className="mx-auto bg-red-100 p-3 rounded-2xl w-16 h-16 flex items-center justify-center mb-4">
              <AlertCircle size={32} className="text-red-600" />
            </div>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Invalid Link</h2>
            <p className="mt-2 text-sm text-slate-500">
              {error || 'This password reset link is invalid or has expired'}
            </p>
          </div>

          <div className="text-center">
            <Link to="/forgot-password" className="btn-secondary inline-flex items-center gap-2">
              <ArrowLeft size={18} />
              Request New Reset Link
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-indigo-50 via-white to-purple-50 overflow-hidden relative">
        <div className="max-w-md w-full glass-card p-8 space-y-8 animate-fade-in relative z-10">
          <div className="text-center">
            <div className="mx-auto bg-emerald-600 text-white p-3 rounded-2xl shadow-lg shadow-emerald-200 w-16 h-16 flex items-center justify-center mb-4">
              <CheckCircle size={32} />
            </div>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Password Reset!</h2>
            <p className="mt-2 text-sm text-slate-500">
              Your password has been successfully reset. Redirecting to login...
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-indigo-50 via-white to-purple-50 overflow-hidden relative">
      {/* Decorative circles */}
      <div className="absolute top-[-10%] left-[-10%] w-72 h-72 bg-indigo-200/30 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-purple-200/30 rounded-full blur-3xl animate-float delay-300" />

      <div className="max-w-md w-full glass-card p-8 space-y-8 animate-fade-in relative z-10">
        <div className="text-center">
          <div className="mx-auto bg-indigo-600 text-white p-3 rounded-2xl shadow-lg shadow-indigo-200 w-16 h-16 flex items-center justify-center mb-4 transition-transform hover:scale-105 animate-float">
            <Lock size={32} />
          </div>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Reset Password</h2>
          <p className="mt-2 text-sm text-slate-500">
            Enter your new password below
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-md flex items-start gap-3">
            <AlertCircle className="text-red-500 mt-0.5 shrink-0" size={18} />
            <p className="text-sm text-red-700">{error}</p>
          </div>
        )}

        <form className="space-y-6" onSubmit={handleSubmit}>
          <div className="animate-fade-in delay-100">
            <label className="block text-sm font-medium text-slate-700 mb-1">New Password</label>
            <input
              type="password"
              required
              minLength={6}
              className="input-field"
              placeholder="Enter new password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
          </div>

          <div className="animate-fade-in delay-200">
            <label className="block text-sm font-medium text-slate-700 mb-1">Confirm Password</label>
            <input
              type="password"
              required
              minLength={6}
              className="input-field"
              placeholder="Confirm new password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full btn-primary flex justify-center items-center gap-2 py-3.5 transition-all animate-fade-in delay-300"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Resetting...
              </span>
            ) : (
              <>
                Reset Password
                <Lock size={18} />
              </>
            )}
          </button>
        </form>

        <div className="text-center animate-fade-in delay-300">
          <Link to="/login" className="text-sm text-slate-500 hover:text-indigo-600 transition-colors inline-flex items-center gap-1">
            <ArrowLeft size={14} />
            Back to Login
          </Link>
        </div>
      </div>
    </div>
  );
}
