import React from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell
} from 'recharts';
import { 
  Link2, 
  Map as MapIcon, 
  ShieldCheck, 
  Zap, 
  Globe,
  Database,
  Terminal,
  Activity,
  CheckCircle2,
  AlertTriangle,
  ArrowUpRight
} from 'lucide-react';

const flowData = [
  { time: '00:00', connections: 450, latency: 12 },
  { time: '04:00', connections: 320, latency: 10 },
  { time: '08:00', connections: 850, latency: 18 },
  { time: '12:00', connections: 1200, latency: 24 },
  { time: '16:00', connections: 950, latency: 20 },
  { time: '20:00', connections: 1400, latency: 28 },
  { time: '23:59', connections: 750, latency: 15 },
];

const KPI_CARDS = [
  { title: 'Private Endpoints', value: '4,284', trend: 'Active', color: 'blue', icon: Link2 },
  { title: 'DNS Resolution', value: '99.99%', trend: 'Success Rate', color: 'emerald', icon: Globe },
  { title: 'Zero Trust Auth', value: '14.2M', trend: 'Monthly Req', color: 'blue', icon: ShieldCheck },
  { title: 'Public Exposure', value: '0.0%', trend: 'Goal: 0%', color: 'emerald', icon: Activity },
];

const ConnectivityDashboard = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Private Connectivity Intelligence</h1>
          <p className="text-slate-400">Enterprise-grade private link management and zero-trust network orchestration.</p>
        </div>
        <div className="flex gap-2">
          <button className="bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all">
            Export Flow Logs
          </button>
          <button className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all">
            Provision New Link
          </button>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {KPI_CARDS.map((card) => (
          <div key={card.title} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl relative group hover:border-slate-700 transition-all">
            <div className="flex justify-between items-start">
              <div className={`p-2 bg-${card.color}-600/10 rounded-lg`}>
                <card.icon className={`w-6 h-6 text-${card.color}-400`} />
              </div>
              <div className={`text-xs font-medium text-slate-400`}>
                {card.trend}
              </div>
            </div>
            <div className="mt-4">
              <p className="text-sm text-slate-500 font-medium">{card.title}</p>
              <p className="text-3xl font-bold text-white mt-1">{card.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Flow Trajectory */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 p-6 rounded-2xl">
          <h3 className="text-lg font-bold text-white mb-6">Internal Connection Trajectory</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={flowData}>
                <defs>
                  <linearGradient id="colorFlow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="time" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px' }}
                />
                <Area type="monotone" dataKey="connections" stroke="#3b82f6" fill="url(#colorFlow)" name="Private Connections" />
                <Area type="monotone" dataKey="latency" stroke="#10b981" fill="transparent" strokeDasharray="5 5" name="Latency (ms)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Multi-Cloud Distribution */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col">
          <h3 className="text-lg font-bold text-white mb-6">Provider Endpoint Distribution</h3>
          <div className="flex-1 space-y-6">
            {[
              { name: 'AWS PrivateLink', count: 2450, total: 4284, color: 'bg-amber-500' },
              { name: 'Azure Private Link', count: 1240, total: 4284, color: 'bg-blue-500' },
              { name: 'GCP Private Service Connect', count: 594, total: 4284, color: 'bg-emerald-500' },
              { name: 'On-Prem Hybrid Link', count: 120, total: 4284, color: 'bg-slate-500' },
            ].map((prov) => (
              <div key={prov.name} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-300 font-medium">{prov.name}</span>
                  <span className="text-slate-400">{prov.count} Endpoints</span>
                </div>
                <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div className={`h-full ${prov.color}`} style={{ width: `${(prov.count/prov.total)*100}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Active Service Connections */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <h3 className="text-lg font-bold text-white">Critical Service Connections</h3>
          <button className="text-blue-400 hover:text-blue-300 text-sm font-medium">View All Links</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-800/50 text-slate-400 text-xs uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4 font-semibold">Service Name</th>
                <th className="px-6 py-4 font-semibold">Internal DNS</th>
                <th className="px-6 py-4 font-semibold">Endpoint IP</th>
                <th className="px-6 py-4 font-semibold">Zero Trust Policy</th>
                <th className="px-6 py-4 font-semibold">Latency</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {[
                { name: 'Payments API', dns: 'payments.internal.com', ip: '10.0.1.52', policy: 'STRICT_mTLS', latency: '4ms' },
                { name: 'User Database', dns: 'users-db.internal.com', ip: '10.0.2.14', policy: 'IAM_IDENTITY', latency: '2ms' },
                { name: 'Auth Engine', dns: 'auth.internal.com', ip: '10.0.1.10', policy: 'STRICT_mTLS', latency: '12ms' },
                { name: 'Metrics Hub', dns: 'metrics.internal.com', ip: '10.0.5.88', policy: 'AUDIT_ONLY', latency: '24ms' },
              ].map((row, i) => (
                <tr key={i} className="hover:bg-slate-800/50 transition-all group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <Zap className="w-4 h-4 text-blue-400" />
                      <span className="text-sm font-medium text-slate-300">{row.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-400 font-mono text-xs">{row.dns}</td>
                  <td className="px-6 py-4 text-sm text-slate-400 font-mono text-xs">{row.ip}</td>
                  <td className="px-6 py-4">
                    <span className="text-[10px] font-bold uppercase bg-slate-800 px-2 py-1 rounded border border-slate-700">{row.policy}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${parseInt(row.latency) < 10 ? 'bg-emerald-500' : 'bg-amber-500'}`}></div>
                      <span className="text-xs text-slate-300">{row.latency}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ConnectivityDashboard;
