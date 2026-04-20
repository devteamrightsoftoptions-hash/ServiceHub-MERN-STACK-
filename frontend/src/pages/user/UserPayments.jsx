import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  CreditCardIcon, PlusIcon, Trash2Icon, ShieldCheckIcon,
  WalletIcon, LockIcon, CheckCircleIcon, XIcon,
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const CARD_GRADIENTS = [
  'from-indigo-600 to-violet-700',
  'from-slate-800 to-slate-900',
  'from-emerald-600 to-teal-700',
  'from-rose-500 to-pink-700',
];

export default function UserPayments() {
  const { toast } = useToast();

  const [paymentMethods, setPaymentMethods] = useState([
    { id: '1', type: 'Visa', last4: '4242', expiry: '12/25', primary: true, grad: 0 },
    { id: '2', type: 'Mastercard', last4: '5555', expiry: '08/26', primary: false, grad: 1 },
  ]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newCard, setNewCard] = useState({ number: '', expiry: '', cvv: '', name: '' });

  useEffect(() => { window.scrollTo(0, 0); }, []);

  const handleAddCard = (e) => {
    e.preventDefault();
    setPaymentMethods(p => [...p, { id: Date.now().toString(), type: 'Visa', last4: newCard.number.slice(-4) || '0000', expiry: newCard.expiry || '01/24', primary: false, grad: p.length % CARD_GRADIENTS.length }]);
    setNewCard({ number: '', expiry: '', cvv: '', name: '' });
    setShowAddForm(false);
    toast({ title: '💳 Card Added', description: 'Your new card has been saved.' });
  };

  const handleRemoveCard = (id) => {
    setPaymentMethods(p => p.filter(m => m.id !== id));
    toast({ title: 'Card Removed', description: 'Payment method has been deleted.' });
  };

  const setPrimary = (id) => {
    setPaymentMethods(p => p.map(m => ({ ...m, primary: m.id === id })));
    toast({ title: 'Primary Card Updated' });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-6 animate-in fade-in duration-500">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-[11px] font-black uppercase tracking-widest text-indigo-500">Payments</p>
          <h1 className="text-3xl font-black tracking-tight text-slate-900">Payment Methods</h1>
          <p className="text-sm text-slate-400 mt-1">Manage your saved cards and payment settings.</p>
        </div>
        {!showAddForm && (
          <Button onClick={() => setShowAddForm(true)} className="h-11 px-6 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold gap-2 shadow-lg shadow-indigo-100">
            <PlusIcon className="w-4 h-4" /> Add New Card
          </Button>
        )}
      </div>

      {/* Add Card Form */}
      {showAddForm && (
        <div className="bg-white rounded-3xl border border-indigo-200 shadow-md p-8 animate-in slide-in-from-top-2 duration-300 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-black text-slate-900">Add a New Card</h2>
              <p className="text-xs text-slate-400 mt-0.5">Your card details are encrypted and secure.</p>
            </div>
            <button onClick={() => setShowAddForm(false)} className="w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 transition-colors">
              <XIcon className="w-4 h-4" />
            </button>
          </div>

          <form onSubmit={handleAddCard} className="space-y-5">
            <div className="space-y-2">
              <Label className="text-xs font-bold uppercase tracking-widest text-slate-400">Card Number</Label>
              <div className="relative">
                <CreditCardIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                <Input placeholder="0000 0000 0000 0000" value={newCard.number} onChange={e => setNewCard({ ...newCard, number: e.target.value })} className="h-12 pl-11 rounded-2xl border-slate-100 bg-slate-50 focus:bg-white font-mono" maxLength={16} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-xs font-bold uppercase tracking-widest text-slate-400">Expiry Date</Label>
                <Input placeholder="MM/YY" value={newCard.expiry} onChange={e => setNewCard({ ...newCard, expiry: e.target.value })} className="h-12 rounded-2xl border-slate-100 bg-slate-50 font-mono" maxLength={5} />
              </div>
              <div className="space-y-2">
                <Label className="text-xs font-bold uppercase tracking-widest text-slate-400">CVV</Label>
                <div className="relative">
                  <LockIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                  <Input placeholder="•••" type="password" value={newCard.cvv} onChange={e => setNewCard({ ...newCard, cvv: e.target.value })} className="h-12 pl-11 rounded-2xl border-slate-100 bg-slate-50 font-mono" maxLength={3} />
                </div>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <Button type="button" variant="ghost" onClick={() => setShowAddForm(false)} className="flex-1 h-11 rounded-2xl bg-slate-50 hover:bg-slate-100 text-slate-500 font-bold text-sm">Cancel</Button>
              <Button type="submit" className="flex-[2] h-11 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold shadow-lg shadow-indigo-100">Save Card</Button>
            </div>
          </form>
        </div>
      )}

      {/* Cards Grid */}
      {paymentMethods.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm py-24 text-center space-y-4">
          <CreditCardIcon className="w-10 h-10 text-slate-100 mx-auto" />
          <p className="font-bold text-slate-600">No cards saved yet</p>
          <Button onClick={() => setShowAddForm(true)} className="rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white h-10 px-6 font-semibold">
            Add Your First Card
          </Button>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 gap-4">
          {paymentMethods.map((method) => (
            <div key={method.id} className={`relative rounded-3xl bg-gradient-to-br ${CARD_GRADIENTS[method.grad]} p-6 text-white shadow-lg overflow-hidden group`}>
              {/* Decorative circles */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-10 -mt-10" />
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full -ml-8 -mb-8" />

              <div className="relative space-y-6">
                <div className="flex items-start justify-between">
                  <div className="w-11 h-11 bg-white/10 rounded-2xl flex items-center justify-center">
                    <CreditCardIcon className="w-5 h-5 text-white/80" />
                  </div>
                  <div className="flex gap-2">
                    {!method.primary && (
                      <button onClick={() => setPrimary(method.id)} className="px-3 py-1 bg-white/10 hover:bg-white/20 text-white text-[10px] font-bold rounded-xl transition-colors">
                        Set Primary
                      </button>
                    )}
                    {method.primary && (
                      <span className="px-3 py-1 bg-white/20 text-white text-[10px] font-bold rounded-xl flex items-center gap-1">
                        <CheckCircleIcon className="w-3 h-3" /> Primary
                      </span>
                    )}
                    <button onClick={() => handleRemoveCard(method.id)} className="w-8 h-8 bg-white/10 hover:bg-red-500/40 rounded-xl flex items-center justify-center transition-colors">
                      <Trash2Icon className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div>
                  <p className="text-lg font-mono font-bold tracking-widest text-white/90">•••• •••• •••• {method.last4}</p>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-widest text-white/50">Expires</p>
                    <p className="text-sm font-bold text-white font-mono">{method.expiry}</p>
                  </div>
                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-widest text-white/50">Type</p>
                    <p className="text-sm font-bold text-white">{method.type}</p>
                  </div>
                  <div className="flex items-center gap-1.5 bg-white/10 px-3 py-1 rounded-xl">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-[9px] font-bold text-white/70 uppercase tracking-widest">Active</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Security Banner */}
      <div className="bg-slate-900 rounded-3xl p-8 text-white flex flex-col md:flex-row items-center gap-6 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-48 h-48 bg-indigo-500/10 rounded-full blur-2xl" />
        <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center shrink-0">
          <ShieldCheckIcon className="w-7 h-7 text-indigo-400" />
        </div>
        <div className="relative">
          <h3 className="font-black text-lg">Bank-level Security</h3>
          <p className="text-sm text-slate-400 mt-1 leading-relaxed">All payments are processed securely. Your card details are encrypted and never stored on our servers.</p>
        </div>
      </div>
    </div>
  );
}
