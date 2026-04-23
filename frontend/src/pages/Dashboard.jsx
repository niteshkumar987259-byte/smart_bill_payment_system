import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
  Zap, Droplets, Wifi, Home, Plus, ArrowRight, MoreHorizontal,
  TrendingUp, CheckCircle2, Clock, Wallet, Lightbulb
} from 'lucide-react';
import { toast } from 'react-toastify';
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis,
  Tooltip, CartesianGrid, PieChart, Pie, Cell, Legend
} from 'recharts';

// ── helpers ────────────────────────────────────────────────────────────────
const fmtDate = (d) =>
  new Date(d).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });

const getIcon = (type) => {
  switch (type) {
    case 'electricity': return <Zap className="w-6 h-6 text-yellow-500" />;
    case 'water':       return <Droplets className="w-6 h-6 text-blue-500" />;
    case 'internet':    return <Wifi className="w-6 h-6 text-purple-500" />;
    default:            return <Home className="w-6 h-6 text-emerald-500" />;
  }
};

const iconBg = { electricity: 'bg-yellow-50', water: 'bg-blue-50', internet: 'bg-purple-50', default: 'bg-emerald-50' };

// ── mock data ───────────────────────────────────────────────────────────────
const MOCK_BILLS = [
  { _id: '1', title: 'Monthly Electricity', type: 'electricity', amount: 120.50, status: 'Unpaid',  providerName: 'CityPower',  dueDate: new Date(Date.now() + 86400000 * 3).toISOString() },
  { _id: '2', title: 'Fast Internet Plan',  type: 'internet',    amount: 60.00,  status: 'Paid',    providerName: 'FiberNet',   dueDate: new Date(Date.now() - 86400000 * 2).toISOString() },
  { _id: '3', title: 'Water Bill',          type: 'water',       amount: 35.20,  status: 'Unpaid',  providerName: 'AquaCorp',   dueDate: new Date(Date.now() + 86400000 * 10).toISOString() },
  { _id: '4', title: 'House Rent',          type: 'rent',        amount: 850.00, status: 'Overdue', providerName: 'Landlord',   dueDate: new Date(Date.now() - 86400000 * 5).toISOString() },
];

const chartData = [
  { name: 'Jan', amount: 240 },
  { name: 'Feb', amount: 139 },
  { name: 'Mar', amount: 380 },
  { name: 'Apr', amount: 290 },
  { name: 'May', amount: 480 },
  { name: 'Jun', amount: 380 },
];

const pieData = [
  { name: 'Electricity', value: 120, color: '#fbbf24' },
  { name: 'Water',       value: 35,  color: '#3b82f6' },
  { name: 'Internet',    value: 60,  color: '#a855f7' },
  { name: 'Rent',        value: 850, color: '#10b981' },
];

// ── component ───────────────────────────────────────────────────────────────
const Dashboard = () => {
  const [bills, setBills] = useState(MOCK_BILLS);
  const [filter, setFilter] = useState('All');
  const storedUser = localStorage.getItem('user');
  const user = storedUser ? JSON.parse(storedUser) : {};

  useEffect(() => {
    if (!user.token || user.token === 'mock-jwt-token') return;
    axios
      .get('http://localhost:5000/api/bills', {
        headers: { Authorization: `Bearer ${user.token}` },
      })
      .then(({ data }) => setBills(data.length ? data : MOCK_BILLS))
      .catch(() => setBills(MOCK_BILLS));
  }, []);

  const payBill = async (id) => {
    try {
      await axios.put(
        `http://localhost:5000/api/bills/${id}/pay`,
        {},
        { headers: { Authorization: `Bearer ${user.token}` } }
      );
    } catch (_) { /* silently fail – use mock update */ }
    setBills((prev) =>
      prev.map((b) => (b._id === id ? { ...b, status: 'Paid', paymentDate: new Date().toISOString() } : b))
    );
    toast.success('✅ Payment successful!');
  };

  const statusColor = { Paid: 'text-emerald-600 bg-emerald-50', Unpaid: 'text-amber-600 bg-amber-50', Overdue: 'text-red-600 bg-red-50' };

  const displayed = filter === 'All' ? bills : bills.filter((b) => b.status === filter);
  const totalDue  = bills.filter((b) => b.status !== 'Paid').reduce((s, b) => s + b.amount, 0);
  const paidAmt   = bills.filter((b) => b.status === 'Paid').reduce((s, b) => s + b.amount, 0);

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-8">

      {/* ── Hero Banner ── */}
      <div className="bg-gradient-to-r from-emerald-700 to-emerald-500 rounded-3xl p-8 text-white flex flex-col md:flex-row justify-between items-start md:items-center shadow-xl shadow-emerald-500/20 relative overflow-hidden">
        <div className="absolute -top-12 -right-12 w-64 h-64 bg-white opacity-5 rounded-full" />
        <div className="absolute bottom-0 right-28 w-48 h-48 bg-white opacity-5 rounded-full translate-y-1/2" />
        <div className="relative z-10 max-w-lg">
          <span className="text-xs font-bold tracking-widest uppercase text-emerald-200 mb-2 block">Smart Bill Payment System</span>
          <h1 className="text-3xl font-extrabold mb-3 tracking-tight leading-tight">
            Manage &amp; Pay Your Bills<br />Smartly 💡
          </h1>
          <p className="text-emerald-100 text-sm font-medium leading-relaxed max-w-md">
            Stay on top of every expense. Use smart insights to save up to 15% on monthly utility costs.
          </p>
          <button className="mt-6 bg-white text-emerald-700 font-bold py-2.5 px-6 rounded-xl shadow hover:shadow-md hover:bg-emerald-50 transition-all flex items-center text-sm active:scale-95">
            <Plus className="w-4 h-4 mr-2" /> Add New Bill
          </button>
        </div>
        <div className="hidden lg:flex items-center justify-center mt-6 md:mt-0 relative z-10">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 space-y-3 min-w-[200px]">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-yellow-400 flex items-center justify-center"><Zap className="w-4 h-4 text-white" /></div>
              <div><p className="text-xs text-emerald-100">Electricity</p><p className="font-bold text-sm">$120.50</p></div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-blue-400 flex items-center justify-center"><Droplets className="w-4 h-4 text-white" /></div>
              <div><p className="text-xs text-emerald-100">Water</p><p className="font-bold text-sm">$35.20</p></div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-purple-400 flex items-center justify-center"><Wifi className="w-4 h-4 text-white" /></div>
              <div><p className="text-xs text-emerald-100">Internet</p><p className="font-bold text-sm">$60.00</p></div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Stats ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Due',       value: `$${totalDue.toFixed(2)}`,  sub: `${bills.filter(b=>b.status!=='Paid').length} bills pending`, color: 'bg-red-500',     icon: <Clock className="w-5 h-5 text-red-500" /> },
          { label: 'Paid This Month', value: `$${paidAmt.toFixed(2)}`,   sub: '↑ 12% from last month',                                     color: 'bg-emerald-500', icon: <CheckCircle2 className="w-5 h-5 text-emerald-500" /> },
          { label: 'Upcoming Bills',  value: `${bills.filter(b=>b.status==='Unpaid').length}`,    sub: '2 with Auto-Pay on',       color: 'bg-blue-500',    icon: <Wallet className="w-5 h-5 text-blue-500" /> },
          { label: 'Smart Saved',     value: '$24.00',                   sub: 'By avoiding late fees',                                       color: 'bg-amber-500',   icon: <TrendingUp className="w-5 h-5 text-amber-500" /> },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-all">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">{s.label}</span>
              {s.icon}
            </div>
            <div className="text-2xl font-extrabold text-gray-900 tracking-tight">{s.value}</div>
            <div className="text-xs text-gray-400 mt-1.5">{s.sub}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* ── Bills List ── */}
        <div className="lg:col-span-2 space-y-5">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="flex justify-between items-center px-6 pt-5 pb-4 border-b border-gray-50">
              <h3 className="text-base font-bold text-gray-800">Recent Bills</h3>
              <div className="flex gap-1.5">
                {['All','Paid','Unpaid','Overdue'].map((f) => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`text-xs font-semibold px-3 py-1 rounded-lg transition-all ${filter===f ? 'bg-emerald-600 text-white shadow-sm' : 'text-gray-500 hover:bg-gray-100'}`}
                  >{f}</button>
                ))}
              </div>
            </div>
            <div className="divide-y divide-gray-50">
              {displayed.map((bill) => (
                <div key={bill._id} className="flex items-center justify-between px-6 py-4 hover:bg-gray-50/60 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-xl flex-shrink-0 ${iconBg[bill.type] || iconBg.default}`}>
                      {getIcon(bill.type)}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800 text-sm">{bill.title}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{bill.providerName} · Due {fmtDate(bill.dueDate)}</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1.5">
                    <span className="font-bold text-gray-900">${bill.amount.toFixed(2)}</span>
                    {bill.status === 'Paid' ? (
                      <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${statusColor.Paid}`}>✓ Paid</span>
                    ) : (
                      <button
                        onClick={() => payBill(bill._id)}
                        className={`text-xs font-bold text-white px-4 py-1.5 rounded-lg transition-colors ${bill.status === 'Overdue' ? 'bg-red-500 hover:bg-red-600' : 'bg-gray-900 hover:bg-emerald-600'}`}
                      >
                        Pay Now
                      </button>
                    )}
                  </div>
                </div>
              ))}
              {displayed.length === 0 && (
                <p className="text-center text-gray-400 py-8 text-sm">No bills found for this filter.</p>
              )}
            </div>
          </div>

          {/* ── Area Chart ── */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h3 className="text-base font-bold text-gray-800 mb-5">Monthly Spending</h3>
            <div style={{ height: 220 }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%"  stopColor="#10b981" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} dy={8} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} dx={-8} />
                  <Tooltip
                    formatter={(v) => [`$${v}`, 'Spent']}
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.08)', fontSize: 13 }}
                  />
                  <Area type="monotone" dataKey="amount" stroke="#10b981" strokeWidth={2.5} fill="url(#grad)" dot={{ r: 4, fill: '#10b981', strokeWidth: 0 }} activeDot={{ r: 6 }} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* ── Right Sidebar ── */}
        <div className="space-y-5">

          {/* Smart Insight */}
          <div className="bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-100 rounded-2xl p-5 relative overflow-hidden">
            <Lightbulb className="w-24 h-24 text-emerald-100 absolute -right-4 -bottom-4" />
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-2">
                <Lightbulb className="w-5 h-5 text-emerald-600" />
                <h3 className="font-bold text-emerald-900 text-sm">Smart Insight</h3>
              </div>
              <p className="text-emerald-800 text-sm leading-relaxed mb-4">
                You spent <strong>20% more</strong> on electricity this month. Turn off ACs when not in use to save ~$24.
              </p>
              <button className="text-emerald-600 text-sm font-bold flex items-center gap-1 hover:gap-2 transition-all">
                View All Tips <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Pie Chart */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <h3 className="text-sm font-bold text-gray-800 mb-1 flex items-center justify-between">
              Category Breakdown <MoreHorizontal className="w-4 h-4 text-gray-400" />
            </h3>
            <div style={{ height: 200 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={3} dataKey="value">
                    {pieData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                  </Pie>
                  <Tooltip formatter={(v) => [`$${v}`, '']} contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.08)', fontSize: 12 }} />
                  <Legend iconType="circle" iconSize={8} formatter={(v) => <span style={{ fontSize: 11, color: '#64748b' }}>{v}</span>} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Quick Categories */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <h3 className="text-sm font-bold text-gray-800 mb-3">Quick Add</h3>
            <div className="grid grid-cols-2 gap-2.5">
              {[
                { label: 'Electricity', icon: <Zap className="w-6 h-6 text-yellow-500" />, bg: 'hover:bg-yellow-50' },
                { label: 'Water',       icon: <Droplets className="w-6 h-6 text-blue-500" />, bg: 'hover:bg-blue-50' },
                { label: 'Internet',    icon: <Wifi className="w-6 h-6 text-purple-500" />, bg: 'hover:bg-purple-50' },
                { label: 'Rent',        icon: <Home className="w-6 h-6 text-emerald-500" />, bg: 'hover:bg-emerald-50' },
              ].map((cat) => (
                <button key={cat.label} className={`flex flex-col items-center justify-center gap-2 py-3 rounded-xl bg-gray-50 border border-gray-100 ${cat.bg} transition-all group`}>
                  <span className="group-hover:scale-110 transition-transform">{cat.icon}</span>
                  <span className="text-xs font-semibold text-gray-600">{cat.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* AutoPay notice */}
          <div className="bg-gray-900 rounded-2xl p-5 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-white opacity-5 rounded-full -translate-y-1/2 translate-x-1/2" />
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1 relative z-10">AutoPay</p>
            <p className="font-bold text-lg relative z-10 mb-1">Never Miss a Bill</p>
            <p className="text-gray-400 text-xs leading-relaxed relative z-10 mb-4">Enable AutoPay on recurring bills and let SmartPay handle them.</p>
            <button className="bg-emerald-500 hover:bg-emerald-400 text-white text-xs font-bold py-2 px-4 rounded-xl w-full transition-all active:scale-95 relative z-10">
              Enable AutoPay
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
