import React, { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, LineChart, Line } from 'recharts';
import { Users, Activity, ShieldCheck, Leaf, Zap, Droplets, Smile, Map, Ticket as TicketIcon } from 'lucide-react';
import { Card, Badge, Button, StarRating } from '../components/UIComponents';
import { ENERGY_DATA, SATISFACTION_DATA, MOCK_TICKETS } from '../constants';
import { generateAdminInsights, predictHappiness } from '../services/geminiService';

const AdminDashboard: React.FC<{ onNavigate: (view: any) => void }> = ({ onNavigate }) => {
  const [insight, setInsight] = useState<string>('Analyzing community metrics...');
  const [happiness, setHappiness] = useState<{ score: number, summary: string, recommendation: string }>({ score: 0, summary: '', recommendation: '' });
  const [activeTab, setActiveTab] = useState<'overview' | 'sustainability'>('overview');

  // Calculate CSAT from tickets
  const ratedTickets = MOCK_TICKETS.filter(t => t.feedbackScore !== undefined && t.feedbackScore > 0);
  const averageRating = ratedTickets.length > 0 
      ? ratedTickets.reduce((acc, curr) => acc + (curr.feedbackScore || 0), 0) / ratedTickets.length 
      : 0;
  
  const csatScore = ratedTickets.length > 0 ? Math.round((averageRating / 5) * 100) : 85; // Default mock if no ratings

  useEffect(() => {
    const loadAI = async () => {
        const text = await generateAdminInsights({
            energyUsage: 'High on weekends',
            ticketResolutionTime: '4.2 hours',
            satisfactionScore: `${csatScore}/100`
        });
        setInsight(text);

        const happyData = await predictHappiness({
            recentTickets: 12,
            events: 2,
            security: "Stable",
            avgRating: averageRating
        });
        setHappiness(happyData);
    };
    loadAI();
  }, [csatScore, averageRating]);

  const StatCard = ({ icon: Icon, title, value, trend, color = 'text-gdev-gold' }: any) => (
    <Card className="p-0 hover:border-gdev-gold/30 transition-colors">
        <div className="flex items-start justify-between">
            <div>
                <p className="text-neutral-400 text-xs font-bold uppercase tracking-wider">{title}</p>
                <h3 className="text-2xl font-serif text-white mt-2">{value}</h3>
            </div>
            <div className={`p-3 rounded-lg bg-neutral-800 ${color}`}>
                <Icon className="w-5 h-5" />
            </div>
        </div>
        <div className="mt-4 flex items-center gap-2 text-xs">
            <span className="text-emerald-400 font-medium">{trend}</span>
            <span className="text-neutral-600">vs last month</span>
        </div>
    </Card>
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
        <div>
            <h1 className="text-3xl font-serif text-white">Command Center</h1>
            <p className="text-neutral-400 mt-1">G-Development Operational Dashboard</p>
        </div>
        <div className="bg-neutral-800 p-1 rounded-lg inline-flex">
            <button 
                onClick={() => setActiveTab('overview')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${activeTab === 'overview' ? 'bg-gdev-gold text-black shadow-lg' : 'text-neutral-400 hover:text-white'}`}
            >
                Overview
            </button>
            <button 
                onClick={() => setActiveTab('sustainability')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${activeTab === 'sustainability' ? 'bg-gdev-gold text-black shadow-lg' : 'text-neutral-400 hover:text-white'}`}
            >
                Sustainability
            </button>
        </div>
      </div>

      {/* AI Insight Banner */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-gradient-to-r from-neutral-800 to-neutral-900 border border-gdev-gold/30 rounded-xl p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
                <Activity className="w-32 h-32 text-gdev-gold" />
            </div>
            <div className="relative z-10">
                <div className="flex items-center gap-2 mb-3">
                    <Badge color="gold">AI OPERATIONAL INSIGHTS</Badge>
                    <span className="text-xs text-neutral-500">Updated just now</span>
                </div>
                <div className="text-neutral-200 leading-relaxed whitespace-pre-line text-sm">
                    {insight}
                </div>
            </div>
        </div>

        {/* Happiness Predictor */}
        <div className="bg-gradient-to-br from-emerald-900/20 to-neutral-900 border border-emerald-500/20 rounded-xl p-6 relative">
             <div className="flex items-center justify-between mb-4">
                <h3 className="text-white font-medium flex items-center gap-2"><Smile className="w-4 h-4 text-emerald-400"/> Happiness Predictor</h3>
                <span className="text-2xl font-bold text-white">{happiness.score}/100</span>
             </div>
             <div className="space-y-3">
                <p className="text-xs text-neutral-400 italic">"{happiness.summary}"</p>
                <div className="p-3 bg-emerald-500/10 rounded border border-emerald-500/20">
                    <p className="text-xs text-emerald-300 font-medium">Recommendation:</p>
                    <p className="text-xs text-white mt-1">{happiness.recommendation}</p>
                </div>
             </div>
        </div>
      </div>

      {activeTab === 'overview' ? (
          <>
            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-4">
                 <Button onClick={() => onNavigate('DIGITAL_TWIN')} variant="secondary" className="h-12 border border-neutral-700">
                    <Map className="w-4 h-4" /> Launch Digital Twin Map
                 </Button>
                 <Button onClick={() => onNavigate('ADMIN_TICKETS')} variant="secondary" className="h-12 border border-neutral-700">
                    <TicketIcon className="w-4 h-4" /> Manage All Tickets
                 </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard icon={Users} title="Residents" value="1,284" trend="+12%" />
                <StatCard icon={ShieldCheck} title="Incidents" value="0" trend="Safe" color="text-emerald-400" />
                <StatCard icon={Activity} title="Vendor Efficiency" value="94%" trend="+2.5%" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card title="Resident Satisfaction Trend">
                    <div className="flex items-center justify-between px-4 mt-2">
                         <div>
                            <p className="text-3xl font-serif text-white">{csatScore}%</p>
                            <p className="text-xs text-neutral-400">Avg Satisfaction Rate</p>
                         </div>
                         <div className="text-right">
                            <StarRating rating={Math.round(averageRating)} readonly />
                            <p className="text-xs text-neutral-500 mt-1">{ratedTickets.length} Reviews Collected</p>
                         </div>
                    </div>
                    <div className="h-56 w-full mt-4">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={SATISFACTION_DATA}>
                                <defs>
                                    <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.3}/>
                                        <stop offset="95%" stopColor="#D4AF37" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                                <XAxis dataKey="name" stroke="#666" fontSize={12} />
                                <YAxis stroke="#666" domain={[0, 100]} fontSize={12} />
                                <Tooltip 
                                    contentStyle={{ backgroundColor: '#1E1E1E', borderColor: '#333', color: '#FFF' }}
                                    itemStyle={{ color: '#D4AF37' }}
                                />
                                <Area type="monotone" dataKey="score" stroke="#D4AF37" fillOpacity={1} fill="url(#colorScore)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </Card>

                <Card title="Ticket Volume by Category">
                    <div className="h-64 w-full mt-4 flex items-center justify-center text-neutral-500">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={[
                                { name: 'HVAC', count: 12 },
                                { name: 'Plumbing', count: 8 },
                                { name: 'Electrical', count: 5 },
                                { name: 'Access', count: 15 },
                                { name: 'Garden', count: 6 },
                            ]}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                                <XAxis dataKey="name" stroke="#666" fontSize={12} />
                                <YAxis stroke="#666" fontSize={12} />
                                <Tooltip 
                                    cursor={{fill: '#333'}}
                                    contentStyle={{ backgroundColor: '#1E1E1E', borderColor: '#333', color: '#FFF' }}
                                />
                                <Bar dataKey="count" fill="#D4AF37" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </Card>
            </div>
          </>
      ) : (
          <div className="space-y-6">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <StatCard icon={Zap} title="Total Energy Load" value="42.8 MWh" trend="-5% (Optimized)" color="text-yellow-400" />
                <StatCard icon={Droplets} title="Water Consumption" value="120 kL" trend="+2%" color="text-blue-400" />
             </div>
             
             <Card title="Energy Optimization (AI Prediction)" className="border-green-900/30">
                <div className="h-80 w-full mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={ENERGY_DATA}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                            <XAxis dataKey="name" stroke="#666" fontSize={12} />
                            <YAxis stroke="#666" fontSize={12} />
                            <Tooltip 
                                contentStyle={{ backgroundColor: '#1E1E1E', borderColor: '#333', color: '#FFF' }}
                            />
                            <Line type="monotone" dataKey="kwh" stroke="#10B981" strokeWidth={3} dot={{r: 4, fill:'#10B981'}} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
                <div className="mt-4 p-4 bg-emerald-900/20 border border-emerald-900/50 rounded-lg flex items-start gap-3">
                    <Leaf className="text-emerald-500 w-5 h-5 mt-0.5" />
                    <div>
                        <h4 className="text-emerald-400 font-medium text-sm">Green Score: 94/100</h4>
                        <p className="text-neutral-400 text-sm mt-1">
                            Solar output is peaking this week. AI suggests shifting irrigation pumps to 14:00-16:00 window to utilize excess solar capacity.
                        </p>
                    </div>
                </div>
             </Card>
          </div>
      )}
    </div>
  );
};

export default AdminDashboard;