import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { Calculator, ArrowRight, Banknote } from 'lucide-react';

export default function ApplyLoan() {
  const [amount, setAmount] = useState('');
  const [interestRate, setInterestRate] = useState('');
  const [duration, setDuration] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const navigate = useNavigate();

  const handleApply = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await api.post('/loans/apply', {
        amount: parseFloat(amount),
        interestRate: parseFloat(interestRate),
        duration: parseInt(duration, 10),
      });
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to submit loan application.');
    } finally {
      setLoading(false);
    }
  };

  const calculateEMI = () => {
    const P = parseFloat(amount);
    const r = parseFloat(interestRate) / 12 / 100;
    const n = parseInt(duration, 10);

    if (isNaN(P) || isNaN(r) || isNaN(n) || P <= 0 || r <= 0 || n <= 0) {
      return 0;
    }

    const emi = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    return emi.toFixed(2);
  };

  const estimatedEMI = calculateEMI();

  return (
    <div className="max-w-2xl mx-auto mt-8">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-slate-900">Apply for a Loan</h1>
        <p className="text-slate-500 mt-2">Fill out the details below to submit your application.</p>
      </div>

      <div className="glass-card p-8">
        {error && (
          <div className="bg-red-50 text-red-700 p-4 rounded-xl mb-6 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleApply} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Loan Amount (PKR)</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Banknote className="text-slate-400" size={18} />
              </div>
              <input
                type="number"
                min="100"
                step="0.01"
                required
                className="input-field pl-10 text-lg"
                placeholder="10000"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Interest Rate (%)</label>
              <input
                type="number"
                min="0.1"
                step="0.1"
                required
                className="input-field"
                placeholder="5.5"
                value={interestRate}
                onChange={(e) => setInterestRate(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Duration (Months)</label>
              <input
                type="number"
                min="1"
                max="360"
                required
                className="input-field"
                placeholder="24"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
              />
            </div>
          </div>

          <div className="bg-indigo-50 border border-indigo-100 p-6 rounded-2xl flex items-start gap-4 mt-8">
            <div className="bg-indigo-100 p-3 rounded-xl shrink-0">
              <Calculator className="text-indigo-600" size={24} />
            </div>
            <div>
              <h4 className="font-semibold text-indigo-900 mb-1">
                Estimated Monthly EMI: <span className="text-2xl font-black text-indigo-600 ml-2">PKR {estimatedEMI}</span>
              </h4>
              <p className="text-sm text-indigo-700 leading-relaxed">
                This is an estimate. A detailed payment schedule will be generated once your loan is approved.
              </p>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full btn-primary py-4 text-lg flex items-center justify-center gap-2 mt-8"
          >
            {loading ? 'Submitting...' : 'Submit Application'}
            {!loading && <ArrowRight size={20} />}
          </button>
        </form>
      </div>
    </div>
  );
}
