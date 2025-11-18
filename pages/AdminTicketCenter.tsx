import React, { useState } from 'react';
import { MOCK_TICKETS } from '../constants';
import { Card, Badge, Button } from '../components/UIComponents';
import { Filter, ChevronRight, AlertOctagon, CheckCircle } from 'lucide-react';

const AdminTicketCenter: React.FC = () => {
  const [filter, setFilter] = useState('All');

  const filteredTickets = filter === 'All' ? MOCK_TICKETS : MOCK_TICKETS.filter(t => t.status === filter || t.priority === filter);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
            <h2 className="text-2xl font-serif text-white">Global Ticket Operations</h2>
            <p className="text-neutral-400">Manage and assign community service requests</p>
        </div>
        <div className="flex gap-2">
            {['All', 'Open', 'High', 'Critical'].map(f => (
                <button 
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all ${filter === f ? 'bg-gdev-gold text-black border-gdev-gold' : 'border-neutral-700 text-neutral-400 hover:border-gdev-gold'}`}
                >
                    {f}
                </button>
            ))}
        </div>
      </div>

      {/* AI Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
         <Card className="md:col-span-3 bg-gradient-to-r from-neutral-900 to-gdev-charcoal border-l-4 border-l-gdev-gold">
            <div className="flex gap-4">
                <div className="p-3 bg-gdev-gold/10 rounded-lg h-fit">
                    <AlertOctagon className="text-gdev-gold w-6 h-6" />
                </div>
                <div>
                    <h4 className="text-white font-bold">AI Operational Insight</h4>
                    <p className="text-sm text-neutral-400 mt-1">
                        High volume of HVAC tickets detected in Cluster B (Villa A-102 to A-108). 
                        Recommended Action: Dispatch senior HVAC team for bulk inspection of main compressor unit.
                    </p>
                </div>
            </div>
         </Card>
         <Card className="flex flex-col justify-center items-center text-center">
            <h3 className="text-3xl font-serif text-white">94%</h3>
            <p className="text-xs text-emerald-400 font-bold uppercase tracking-wide">SLA Compliance</p>
         </Card>
      </div>

      {/* Ticket List */}
      <div className="bg-gdev-charcoal rounded-xl border border-neutral-800 overflow-hidden">
         <table className="w-full text-left border-collapse">
            <thead>
                <tr className="bg-neutral-900 text-neutral-500 text-xs uppercase tracking-wider border-b border-neutral-800">
                    <th className="p-4 font-medium">ID & Subject</th>
                    <th className="p-4 font-medium">Location</th>
                    <th className="p-4 font-medium">Priority</th>
                    <th className="p-4 font-medium">Status</th>
                    <th className="p-4 font-medium">Vendor</th>
                    <th className="p-4 font-medium">Action</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-neutral-800">
                {filteredTickets.map(ticket => (
                    <tr key={ticket.id} className="hover:bg-white/5 transition-colors group">
                        <td className="p-4">
                            <div className="font-medium text-white">{ticket.title}</div>
                            <div className="text-xs text-neutral-500">#{ticket.id} • {ticket.category}</div>
                        </td>
                        <td className="p-4 text-sm text-neutral-300">{ticket.location || 'N/A'}</td>
                        <td className="p-4">
                            <Badge color={ticket.priority === 'Critical' || ticket.priority === 'Emergency' ? 'red' : ticket.priority === 'High' ? 'orange' : 'gold'}>
                                {ticket.priority}
                            </Badge>
                        </td>
                        <td className="p-4">
                            <div className="flex items-center gap-2 text-sm">
                                {ticket.status === 'Resolved' ? <CheckCircle className="w-4 h-4 text-green-500" /> : <div className="w-2 h-2 rounded-full bg-gdev-gold" />}
                                <span className="text-neutral-300">{ticket.status}</span>
                            </div>
                        </td>
                        <td className="p-4 text-sm text-neutral-400">{ticket.vendor || 'Unassigned'}</td>
                        <td className="p-4">
                            <Button variant="outline" className="h-8 text-xs px-3">Manage <ChevronRight className="w-3 h-3" /></Button>
                        </td>
                    </tr>
                ))}
            </tbody>
         </table>
      </div>
    </div>
  );
};

export default AdminTicketCenter;
