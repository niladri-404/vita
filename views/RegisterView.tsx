import React, { useState } from 'react';
import { Zap, ShieldCheck, Mail, Lock, User as UserIcon, UserPlus } from 'lucide-react';

interface RegisterViewProps {
  onRegister: (name: string, email: string, uid: string) => void;
  onNavigateToLogin: () => void;
}

const RegisterView: React.FC<RegisterViewProps> = ({ onRegister, onNavigateToLogin }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!fullName || !email || !password || !confirmPassword) {
      setError('All neural sync parameters required.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match. Protocol failed.');
      return;
    }

    // Simulate Firebase Auth Registration
    const mockUid = `uid-${Date.now()}`;
    onRegister(fullName, email, mockUid);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-6">
      <div className="max-w-md w-full animate-fade-in">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-slate-900 rounded-[2rem] text-white shadow-2xl mb-8">
            <UserPlus size={40} strokeWidth={3} />
          </div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tighter italic uppercase">Enrollment</h2>
          <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.3em] mt-3">Personnel Node Registration</p>
        </div>

        <div className="soft-card p-12 bg-white">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
              <div className="relative group">
                <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-slate-900 transition-colors">
                  <UserIcon size={18} />
                </div>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full pl-14 pr-6 py-5 bg-slate-50 border-none rounded-2xl focus:bg-white focus:ring-2 focus:ring-slate-900 transition-all outline-none font-bold text-slate-900 italic placeholder:text-slate-200"
                  placeholder="John Doe"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
              <div className="relative group">
                <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-slate-900 transition-colors">
                  <Mail size={18} />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-14 pr-6 py-5 bg-slate-50 border-none rounded-2xl focus:bg-white focus:ring-2 focus:ring-slate-900 transition-all outline-none font-bold text-slate-900 italic placeholder:text-slate-200"
                  placeholder="patient@gmail.com"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Create Password</label>
              <div className="relative group">
                <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-slate-900 transition-colors">
                  <Lock size={18} />
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-14 pr-6 py-5 bg-slate-50 border-none rounded-2xl focus:bg-white focus:ring-2 focus:ring-slate-900 transition-all outline-none font-bold text-slate-900 italic placeholder:text-slate-200"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Confirm Identity Key</label>
              <div className="relative group">
                <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-slate-900 transition-colors">
                  <Lock size={18} />
                </div>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full pl-14 pr-6 py-5 bg-slate-50 border-none rounded-2xl focus:bg-white focus:ring-2 focus:ring-slate-900 transition-all outline-none font-bold text-slate-900 italic placeholder:text-slate-200"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            {error && (
              <p className="text-[11px] font-black text-rose-600 bg-rose-50 p-5 rounded-2xl border border-rose-100 uppercase tracking-widest italic">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full bg-slate-900 text-white py-5.5 rounded-3xl font-black text-[13px] uppercase tracking-[0.2em] shadow-2xl active:scale-[0.98] transition-all hover:bg-slate-800"
            >
              Initialize Node Sync
            </button>
            
            <div className="text-center pt-4">
               <button 
                  type="button"
                  onClick={onNavigateToLogin}
                  className="text-[10px] font-black text-blue-600 hover:text-blue-800 uppercase tracking-widest transition-colors"
                >
                 Already have a node? Login
               </button>
            </div>
            
            <div className="text-center pt-2">
               <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest italic">
                 Security Protocols Active &bull; Alpha-Sector
               </p>
            </div>
          </form>
        </div>
        
        <div className="mt-12 flex items-center justify-center gap-3 text-slate-300">
           <ShieldCheck size={16} />
           <p className="text-[10px] font-black uppercase tracking-widest italic">
             Encrypted Registration Node &bull; v2.6.0
           </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterView;