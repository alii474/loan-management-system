import { useState, useEffect } from 'react';
import api from '../services/api';
import { Users, CreditCard, CheckCircle, XCircle } from 'lucide-react';

export default function AdminDashboard() {
  const [loans, setLoans] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [loansRes, usersRes] = await Promise.all([
        api.get('/admin/loans'),
        api.get('/admin/users')
      ]);
      setLoans(loansRes.data);
      setUsers(usersRes.data);
    } catch (error) {
      console.error('Failed to fetch admin data', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (id: number, status: string) => {
    try {
      await api.put(`/admin/loans/${id}/status`, { status });
      // Update local state
      setLoans(loans.map(loan => loan.id === id ? { ...loan, status } : loan));
    } catch (error) {
      console.error('Failed to update status', error);
    }
  };

  if (loading) return <div className="text-center py-20">Loading Dashboard...</div>;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Admin Dashboard</h1>
        <p className="text-slate-500">Overview of all users and loan applications.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="glass-card p-6 flex items-center gap-4 border-l-4 border-l-indigo-500">
          <div className="bg-indigo-50 p-4 rounded-xl">
            <Users className="text-indigo-600" size={28} />
          </div>
          <div>
            <div className="text-3xl font-bold text-slate-800">{users.length}</div>
            <div className="text-sm text-slate-500 font-medium">Registered Users</div>
          </div>
        </div>
        
        <div className="glass-card p-6 flex items-center gap-4 border-l-4 border-l-emerald-500">
          <div className="bg-emerald-50 p-4 rounded-xl">
            <CreditCard className="text-emerald-600" size={28} />
          </div>
          <div>
            <div className="text-3xl font-bold text-slate-800">{loans.length}</div>
            <div className="text-sm text-slate-500 font-medium">Total Loan Applications</div>
          </div>
        </div>
      </div>

      <div className="glass-card overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
          <h2 className="text-lg font-bold text-slate-800">Recent Loan Applications</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-sm font-medium text-slate-500 bg-white">
                <th className="px-6 py-4">ID</th>
                <th className="px-6 py-4">User Details</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Rate / Duration</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white/50">
              {loans.map(loan => (
                <tr key={loan.id} className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 font-medium text-slate-700">#{loan.id}</td>
                  <td className="px-6 py-4">
                    <div className="font-bold text-slate-900">{loan.user_name}</div>
                    <div className="text-xs text-slate-500 font-medium">CNIC: {loan.cnic_number}</div>
                    <div className="text-xs text-slate-400">Phone: {loan.phone_number}</div>
                  </td>
                  <td className="px-6 py-4 font-bold text-slate-900">PKR {parseFloat(loan.amount).toLocaleString()}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{loan.interest_rate}% / {loan.duration} mos</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 text-xs font-bold uppercase rounded-full 
                      ${loan.status === 'approved' ? 'bg-emerald-100 text-emerald-800' : 
                        loan.status === 'rejected' ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-800'}`}>
                      {loan.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right space-x-2">
                    {loan.status === 'pending' && (
                      <>
                        <button onClick={() => handleUpdateStatus(loan.id, 'approved')} className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors" title="Approve">
                          <CheckCircle size={20} />
                        </button>
                        <button onClick={() => handleUpdateStatus(loan.id, 'rejected')} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Reject">
                          <XCircle size={20} />
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
