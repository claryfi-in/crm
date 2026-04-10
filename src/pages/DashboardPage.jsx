import { ResponsiveContainer, AreaChart, Area, XAxis, Tooltip } from 'recharts';
const trend = [
  { name: 'Jan', mrr: 12000 },
  { name: 'Feb', mrr: 14800 },
  { name: 'Mar', mrr: 16900 },
  { name: 'Apr', mrr: 20100 },
  { name: 'May', mrr: 24400 },
  { name: 'Jun', mrr: 28100 }
];
const tasks = [
  ['Verify KYB documents', 'Nimbus Capital', 'Today'],
  ['Send renewal offer', 'Alta Payments', 'Tomorrow'],
  ['Call onboarding lead', 'Orion Foods', 'Today'],
  ['Review failed payout alert', 'Mela Commerce', '2 hrs']
];
export function DashboardPage() {
  return (
    <section className="content-grid">
      <div className="metric-card"><span>ARR</span><strong>$337.2K</strong><small>+18.4% QoQ</small></div>
      <div className="metric-card"><span>Active customers</span><strong>128</strong><small>14 in onboarding</small></div>
      <div className="metric-card"><span>Pipeline value</span><strong>$94.6K</strong><small>22 open deals</small></div>
      <div className="metric-card"><span>Recovery rate</span><strong>91.2%</strong><small>Charge resolution</small></div>
      <article className="panel chart-panel">
        <div className="panel-head"><h2>Revenue momentum</h2><p>Net recurring revenue growth</p></div>
        <div className="chart-wrap">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={trend}>
              <defs><linearGradient id="fillMrr" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#01696f" stopOpacity={0.4}/><stop offset="95%" stopColor="#01696f" stopOpacity={0}/></linearGradient></defs>
              <XAxis dataKey="name" axisLine={false} tickLine={false} />
              <Tooltip />
              <Area type="monotone" dataKey="mrr" stroke="#01696f" fill="url(#fillMrr)" strokeWidth={3} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </article>
      <article className="panel">
        <div className="panel-head"><h2>Ops queue</h2><p>Actions that unblock cash flow</p></div>
        <div className="task-list">
          {tasks.map(([title, account, due]) => <div key={title} className="task-item"><div><strong>{title}</strong><p>{account}</p></div><span>{due}</span></div>)}
        </div>
      </article>
    </section>
  );
}
