import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, ArrowLeft, CheckCircle, AlertCircle, Key } from 'lucide-react';
import api from '../services/api';

export default function ForgotPassword() {
  const [step, setStep] = useState(1); // 1: form, 2: otp, 3: success
  const [cnicNumber, setCnicNumber] = useState('');
  const [contactValue, setContactValue] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [contactType, setContactType] = useState<'email' | 'phone'>('email');

  const handleGenerateOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await api.post('/otp/generate', { cnicNumber, contactValue });
      setContactType(response.data.contactType);
      setStep(2);
      
      // In development, show OTP
      if (response.data.otpCode) {
        setSuccess(`Development OTP: ${response.data.otpCode}`);
      }
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to send OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    if (newPassword.length < 6) {
      setError('Password must be at least 6 characters');
      setLoading(false);
      return;
    }

    try {
      await api.post('/otp/verify', { 
        cnicNumber, 
        contactValue, 
        otpCode, 
        newPassword 
      });
      setStep(3);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to verify OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleResendOTP = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await api.post('/otp/resend', { cnicNumber, contactValue });
      
      if (response.data.otpCode) {
        setSuccess(`Development OTP: ${response.data.otpCode}`);
      } else {
        setSuccess('OTP resent successfully');
      }
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to resend OTP');
    } finally {
      setLoading(false);
    }
  };

  if (step === 3) {
    return (
      <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-indigo-50 via-white to-purple-50 overflow-hidden relative">
        <div className="absolute top-[-10%] left-[-10%] w-72 h-72 bg-indigo-200/30 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-purple-200/30 rounded-full blur-3xl animate-float delay-300" />

        <div className="max-w-md w-full glass-card p-8 space-y-8 animate-fade-in relative z-10">
          <div className="text-center">
            <div className="mx-auto bg-emerald-600 text-white p-3 rounded-2xl shadow-lg shadow-emerald-200 w-16 h-16 flex items-center justify-center mb-4">
              <CheckCircle size={32} />
            </div>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Password Reset!</h2>
            <p className="mt-2 text-sm text-slate-500">
              Your password has been successfully reset
            </p>
          </div>

          <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-xl">
            <p className="text-sm text-emerald-800 text-center">
              You can now login with your new password
            </p>
          </div>

          <div className="text-center">
            <Link to="/login" className="btn-primary inline-flex items-center gap-2">
              <ArrowLeft size={18} />
              Back to Login
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-indigo-50 via-white to-purple-50 overflow-hidden relative">
      <div className="absolute top-[-10%] left-[-10%] w-72 h-72 bg-indigo-200/30 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-purple-200/30 rounded-full blur-3xl animate-float delay-300" />

      <div className="max-w-md w-full glass-card p-8 space-y-8 animate-fade-in relative z-10">
        <div className="text-center">
          <div className="mx-auto bg-indigo-600 text-white p-3 rounded-2xl shadow-lg shadow-indigo-200 w-16 h-16 flex items-center justify-center mb-4 transition-transform hover:scale-105 animate-float">
            {step === 1 ? <Mail size={32} /> : <Key size={32} />}
          </div>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            {step === 1 ? 'Reset Password' : 'Enter OTP'}
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            {step === 1 
              ? 'Enter your CNIC and registered contact to receive OTP'
              : `Enter the 6-digit code sent to your ${contactType}`
            }
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-md flex items-start gap-3">
            <AlertCircle className="text-red-500 mt-0.5 shrink-0" size={18} />
            <p className="text-sm text-red-700">{error}</p>
          </div>
        )}

        {success && (
          <div className="bg-emerald-50 border-l-4 border-emerald-500 p-4 rounded-md">
            <p className="text-sm text-emerald-700">{success}</p>
          </div>
        )}

        {step === 1 ? (
          <form className="space-y-6" onSubmit={handleGenerateOTP}>
            <div className="animate-fade-in delay-100">
              <label className="block text-sm font-medium text-slate-700 mb-1">CNIC Number</label>
              <input
                type="text"
                required
                className="input-field"
                placeholder="42101-1234567-1"
                value={cnicNumber}
                onChange={(e) => setCnicNumber(e.target.value)}
              />
            </div>

            <div className="animate-fade-in delay-200">
              <label className="block text-sm font-medium text-slate-700 mb-1">Registered Email or Phone</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  {contactValue.includes('@') ? (
                    <Mail className="text-slate-400" size={18} />
                  ) : (
                    <Phone className="text-slate-400" size={18} />
                  )}
                </div>
                <input
                  type="text"
                  required
                  className="input-field pl-10"
                  placeholder="email@example.com or 03001234567"
                  value={contactValue}
                  onChange={(e) => setContactValue(e.target.value)}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary flex justify-center items-center gap-2 py-3.5 transition-all animate-fade-in delay-300"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Sending OTP...
                </span>
              ) : (
                <>
                  Send OTP
                  <Mail size={18} />
                </>
              )}
            </button>
          </form>
        ) : (
          <form className="space-y-6" onSubmit={handleVerifyOTP}>
            <div className="animate-fade-in delay-100">
              <label className="block text-sm font-medium text-slate-700 mb-1">Enter 6-digit OTP</label>
              <input
                type="text"
                required
                maxLength={6}
                className="input-field text-center text-2xl font-mono tracking-widest"
                placeholder="000000"
                value={otpCode}
                onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))}
              />
            </div>

            <div className="animate-fade-in delay-200">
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

            <div className="animate-fade-in delay-300">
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
              className="w-full btn-primary flex justify-center items-center gap-2 py-3.5 transition-all animate-fade-in delay-400"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Verifying...
                </span>
              ) : (
                <>
                  Reset Password
                  <Key size={18} />
                </>
              )}
            </button>

            <div className="text-center animate-fade-in delay-500">
              <button
                type="button"
                onClick={handleResendOTP}
                disabled={loading}
                className="text-sm text-indigo-600 hover:text-indigo-500 font-medium transition-colors"
              >
                Didn't receive code? Resend OTP
              </button>
            </div>
          </form>
        )}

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
