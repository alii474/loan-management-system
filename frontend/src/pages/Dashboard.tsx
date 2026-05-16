import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { PlusCircle, Clock, CheckCircle2, XCircle, CreditCard, ArrowRight, User, Phone, MapPin, Fingerprint } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import { useContext } from 'react';

interface Loan {
  id: number;
  amount: string;
  interest_rate: string;
  duration: number;
  status: 'pending' | 'approved' | 'rejected';
  created_at: string;
}

export default function Dashboard() {
  const [loans, setLoans] = useState<Loan[]>([]);
  const [loading, setLoading] = useState(true);
  const auth = useContext(AuthContext);
  const user = auth?.user;

  useEffect(() => {
    fetchLoans();
  }, []);

  const fetchLoans = async () => {
    try {
      const response = await api.get('/loans/my-loans');
      setLoans(response.data);
    } catch (error) {
      console.error('Failed to fetch loans:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved': return <CheckCircle2 className="text-emerald-500" size={20} />;
      case 'rejected': return <XCircle className="text-red-500" size={20} />;
      default: return <Clock className="text-amber-500" size={20} />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-emerald-100 text-emerald-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-amber-100 text-amber-800';
    }
  };

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Welcome, {user?.name}</h1>
          <p className="text-slate-500 mt-1 font-medium">Manage your active and pending loan applications.</p>
        </div>
        <Link to="/apply" className="btn-primary group">
          <PlusCircle size={20} className="transition-transform group-hover:rotate-90" />
          Apply for a New Loan
        </Link>
      </div>

      {/* User Profile Summary */}
      <div className="glass-card p-6 bg-indigo-600 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl" />
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="flex items-center gap-4">
            <div className="bg-white/20 p-3 rounded-2xl">
              <User size={24} />
            </div>
            <div>
              <p className="text-indigo-100 text-xs font-bold uppercase tracking-wider">Full Name</p>
              <p className="font-bold text-lg">{user?.name}</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="bg-white/20 p-3 rounded-2xl">
              <Fingerprint size={24} />
            </div>
            <div>
              <p className="text-indigo-100 text-xs font-bold uppercase tracking-wider">CNIC Number</p>
              <p className="font-bold text-lg">{user?.cnic_number || 'N/A'}</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="bg-white/20 p-3 rounded-2xl">
              <Phone size={24} />
            </div>
            <div>
              <p className="text-indigo-100 text-xs font-bold uppercase tracking-wider">Phone Number</p>
              <p className="font-bold text-lg">{user?.phone_number || 'N/A'}</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="bg-white/20 p-3 rounded-2xl">
              <MapPin size={24} />
            </div>
            <div>
              <p className="text-indigo-100 text-xs font-bold uppercase tracking-wider">Home Address</p>
              <p className="font-bold text-sm truncate max-w-[200px]" title={user?.home_address}>{user?.home_address || 'N/A'}</p>
            </div>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="flex flex-col justify-center items-center py-24 gap-4">
          <div className="w-12 h-12 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
          <p className="text-slate-400 font-medium animate-pulse">Fetching your details...</p>
        </div>
      ) : loans.length === 0 ? (
        <div className="glass-card text-center py-20 px-6 border-dashed border-2 border-slate-200 bg-transparent">
          <div className="mx-auto bg-indigo-50 w-20 h-20 rounded-3xl flex items-center justify-center mb-6 text-indigo-500 animate-float">
            <CreditCard size={40} />
          </div>
          <h3 className="text-2xl font-bold text-slate-900">No loans found</h3>
          <p className="text-slate-500 mt-3 max-w-sm mx-auto text-lg">You don't have any active or pending loan applications yet. Ready to get started?</p>
          <Link to="/apply" className="btn-primary inline-flex items-center gap-2 mt-8 py-4 px-8">
            <PlusCircle size={22} />
            Start Your First Application
          </Link>
        </div>
      ) : (
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {loans.map((loan, index) => (
            <div 
              key={loan.id} 
              className={`glass-card p-7 flex flex-col hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group relative overflow-hidden animate-fade-in`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Decorative accent */}
              <div className={`absolute top-0 right-0 w-24 h-24 -mr-8 -mt-8 rounded-full opacity-10 transition-transform group-hover:scale-150 ${
                loan.status === 'approved' ? 'bg-emerald-500' : loan.status === 'rejected' ? 'bg-red-500' : 'bg-amber-500'
              }`} />

              <div className="flex justify-between items-start mb-6">
                <div className={`px-4 py-1.5 rounded-xl text-[10px] font-extrabold uppercase tracking-widest flex items-center gap-2 shadow-sm ${getStatusBadge(loan.status)}`}>
                  {getStatusIcon(loan.status)}
                  {loan.status}
                </div>
                <span className="text-xs text-slate-400 font-semibold bg-slate-50 px-2 py-1 rounded-lg">
                  {new Date(loan.created_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                </span>
              </div>
              
              <div className="mb-8">
                <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Total Loan Amount</div>
                <div className="text-4xl font-black text-slate-900">PKR {parseFloat(loan.amount).toLocaleString()}</div>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-auto p-5 bg-slate-50/50 rounded-2xl border border-slate-100 backdrop-blur-sm">
                <div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Interest Rate</div>
                  <div className="text-lg font-bold text-slate-800">{loan.interest_rate}<span className="text-indigo-500 text-sm ml-0.5">%</span></div>
                </div>
                <div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Duration</div>
                  <div className="text-lg font-bold text-slate-800">{loan.duration}<span className="text-slate-400 text-sm ml-1 font-medium">mos</span></div>
                </div>
              </div>

              {loan.status === 'approved' && (
                <div className="mt-6 pt-6 border-t border-slate-100 flex justify-between items-center">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-0.5">Estimated EMI</span>
                    <span className="text-2xl font-black text-indigo-600">
                      PKR {((parseFloat(loan.amount) * (parseFloat(loan.interest_rate) / 12 / 100) * Math.pow(1 + (parseFloat(loan.interest_rate) / 12 / 100), loan.duration)) / (Math.pow(1 + (parseFloat(loan.interest_rate) / 12 / 100), loan.duration) - 1)).toFixed(2)}
                      <span className="text-xs text-slate-400 font-medium ml-1">/mo</span>
                    </span>
                  </div>
                  <div className="bg-indigo-50 p-2 rounded-xl text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                    <ArrowRight size={20} />
                  </div>
                </div>
              )}

              {loan.status === 'pending' && (
                <div className="mt-6 p-4 bg-amber-50 rounded-2xl border border-amber-100 flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                  <span className="text-xs font-semibold text-amber-800">Application under review</span>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
