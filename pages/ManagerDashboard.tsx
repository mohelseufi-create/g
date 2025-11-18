import React from 'react';
import { ClipboardList, Users, AlertOctagon, MapPin, CheckSquare, Star } from 'lucide-react';
import { Card, Button, Badge } from '../components/UIComponents';
import { MOCK_TICKETS } from '../constants';

const ManagerDashboard: React.FC<{ onNavigate: (view: any) => void }> = ({ onNavigate }) => {
  const pendingTickets = MOCK_TICKETS.filter(t => t.status !== 'Resolved');
  const recentlyResolved = MOCK_TICKETS.filter(t => t.status === 'Resolved');

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-20">
      <div>
        <h1 className="text-3xl font-serif text-white">Operations Center</h1>
        <p className="text-neutral-400 mt-1">Compound Manager • Daily Overview</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="bg-neutral-900 border-gdev-gold/20">
            <div className="text-neutral-400 text-xs uppercase tracking-wider mb-1">Active Tickets</div>
            <div className="text-2xl font-serif text-white">{pendingTickets.length}</div>
        </Card>
        <Card className="bg-neutral-900 border-gdev-gold/20">
            <div className="text-neutral-400 text-xs uppercase tracking-wider mb-1">Staff On-Site</div>
            <div className="text-2xl font-serif text-white">42</div>
        </Card>
        <Card className="bg-neutral-900 border-gdev-gold/20">
            <div className="text-neutral-400 text-xs uppercase tracking-wider mb-1">Gate Traffic</div>
            <div className="text-2xl font-serif text-white">High</div>
        </Card>
        <Card className="bg-neutral-900 border-gdev-gold/20 cursor-pointer hover:bg-red-900/10 hover:border-red-500 transition-colors" onClick={() => onNavigate('EMERGENCY')}>
            <div className="text-red-400 text-xs uppercase tracking-wider mb-1 flex items-center gap-2"><AlertOctagon className="w-3 h-3"/> Emergencies</div>
            <div className="text-2xl font-serif text-white">0</div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Daily Checklist */}
        <Card title="Daily Operations Checklist" className="lg:col-span-1">
            <div className="space-y-3">
                {[
                    { id: 1, task: 'Morning Security Briefing', time: '08:00 AM', done: true },
                    { id: 2, task: 'Pool Chemistry Check', time: '09:30 AM', done: true },
                    { id: 3, task: 'Landscaping Vendor Review', time: '11:00 AM', done: false },
                    { id: 4, task: 'Gate 4 Camera Maintenance', time: '02:00 PM', done: false },
                    { id: 5, task: 'Evening Lighting Inspection', time: '06:00 PM', done: false },
                ].map(item => (
                    <div key={item.id} className="flex items-start gap-3 p-3 rounded-lg bg-neutral-800/50 border border-neutral-800 hover:border-neutral-700 transition-colors cursor-pointer group">
                        <div className={`mt-0.5 w-5 h-5 rounded border flex items-center justify-center ${item.done ? 'bg-gdev-gold border-gdev-gold text-black' : 'border-neutral-600 text-transparent group-hover:border-gdev-gold'}`}>
                            <CheckSquare className="w-3.5 h-3.5" />
                        </div>
                        <div>
                            <p className={`text-sm font-medium ${item.done ? 'text-neutral-500 line-through' : 'text-white'}`}>{item.task}</p>
                            <p className="text-xs text-neutral-500 mt-1">{item.time}</p>
                        </div>
                    </div>
                ))}
            </div>
        </Card>

        {/* Priority Tickets Queue */}
        <Card title="Priority Issues Queue" className="lg:col-span-2" action={<Button variant="outline" className="text-xs h-8" onClick={() => onNavigate('ADMIN_TICKETS')}>View All</Button>}>
            <div className="space-y-3">
                {pendingTickets.slice(0, 3).map(ticket => (
                    <div key={ticket.id} className="flex items-center justify-between p-4 bg-neutral-800/30 rounded-lg border border-neutral-800 hover:border-gdev-gold/30 transition-colors">
                        <div className="flex items-center gap-4">
                            <div className={`p-2 rounded-full ${ticket.priority === 'Critical' ? 'bg-red-900/30 text-red-400' : 'bg-gdev-gold/10 text-gdev-gold'}`}>
                                <AlertOctagon className="w-5 h-5" />
                            </div>
                            <div>
                                <h4 className="text-white font-medium">{ticket.title}</h4>
                                <div className="flex items-center gap-3 mt-1 text-xs text-neutral-400">
                                    <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {ticket.location}</span>
                                    <span>•</span>
                                    <span>{ticket.vendor || 'Unassigned'}</span>
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-col items-end gap-2">
                            <Badge color={ticket.priority === 'Critical' ? 'red' : 'gold'}>{ticket.priority}</Badge>
                            <div className="flex gap-2">
                                <button className="text-xs text-neutral-400 hover:text-white underline">Chat</button>
                                <button className="text-xs text-gdev-gold hover:text-white underline">Details</button>
                            </div>
                        </div>
                    </div>
                ))}
                {pendingTickets.length === 0 && (
                    <div className="text-center py-8 text-neutral-500 italic">All quiet. No pending high priority tickets.</div>
                )}
                
                {/* Show recently rated tickets */}
                {recentlyResolved.filter(t => t.feedbackScore).length > 0 && (
                    <div className="pt-4 border-t border-neutral-800">
                        <p className="text-xs text-neutral-500 font-bold uppercase tracking-wide mb-2">Recent Feedback</p>
                        {recentlyResolved.filter(t => t.feedbackScore).slice(0,2).map(ticket => (
                            <div key={ticket.id} className="flex items-center justify-between p-2 rounded bg-neutral-900/50 border border-neutral-800 mb-2">
                                <div className="flex items-center gap-2">
                                     <span className="text-sm text-white truncate max-w-[150px]">{ticket.title}</span>
                                     <span className="text-xs text-neutral-500">- {ticket.vendor}</span>
                                </div>
                                <div className="flex items-center gap-1 text-gdev-gold">
                                    <span className="text-sm font-bold">{ticket.feedbackScore}</span>
                                    <Star className="w-3 h-3 fill-gdev-gold" />
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </Card>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
         {/* Vendor Status */}
         <Card title="Vendor Presence">
             <div className="flex flex-col gap-3">
                 <div className="flex justify-between items-center p-3 border-b border-neutral-800">
                     <div className="flex items-center gap-3">
                         <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                         <span className="text-white text-sm">CoolAir HVAC Team</span>
                     </div>
                     <span className="text-xs text-neutral-500">Checked In: 09:15 AM</span>
                 </div>
                 <div className="flex justify-between items-center p-3 border-b border-neutral-800">
                     <div className="flex items-center gap-3">
                         <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                         <span className="text-white text-sm">AquaFix Pool Service</span>
                     </div>
                     <span className="text-xs text-neutral-500">Checked In: 10:00 AM</span>
                 </div>
                 <div className="flex justify-between items-center p-3">
                     <div className="flex items-center gap-3">
                         <div className="w-2 h-2 rounded-full bg-neutral-600" />
                         <span className="text-neutral-400 text-sm">GreenLife Scapes</span>
                     </div>
                     <span className="text-xs text-neutral-500">Expected: 02:00 PM</span>
                 </div>
             </div>
         </Card>

         {/* Quick Actions */}
         <Card title="Manager Actions">
            <div className="grid grid-cols-2 gap-3">
                <Button variant="outline" className="h-12 justify-start">
                    <Users className="w-4 h-4" /> Message Residents
                </Button>
                <Button variant="outline" className="h-12 justify-start">
                    <AlertOctagon className="w-4 h-4" /> Log Incident
                </Button>
                <Button variant="outline" className="h-12 justify-start">
                    <ClipboardList className="w-4 h-4" /> Audit Request
                </Button>
                <Button variant="outline" className="h-12 justify-start">
                    <CheckSquare className="w-4 h-4" /> Approve Visitors
                </Button>
            </div>
         </Card>
      </div>
    </div>
  );
};

export default ManagerDashboard;