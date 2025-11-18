import React, { useState } from 'react';
import { Wrench, AlertCircle, CheckCircle, Clock, Camera, MapPin, X, Star, ChevronRight } from 'lucide-react';
import { Card, Button, Input, TextArea, Badge, Modal, StarRating } from '../components/UIComponents';
import { MOCK_TICKETS, MAP_ZONES } from '../constants';
import { Ticket, TicketPriority, TicketStatus } from '../types';
import { analyzeTicketWithAI } from '../services/geminiService';
import DigitalTwin from './DigitalTwin';

const Services: React.FC = () => {
  const [tickets, setTickets] = useState<Ticket[]>(MOCK_TICKETS);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isMapPickerOpen, setIsMapPickerOpen] = useState(false);
  const [newTicket, setNewTicket] = useState({ title: '', description: '', location: '' });
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  
  // Rating State
  const [ratingModalOpen, setRatingModalOpen] = useState(false);
  const [selectedTicketId, setSelectedTicketId] = useState<string | null>(null);
  const [ratingScore, setRatingScore] = useState(0);
  const [ratingComment, setRatingComment] = useState('');

  const quickCategories = ['AC/HVAC', 'Plumbing', 'Electrical', 'Internet', 'Appliance'];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsAnalyzing(true);

    const analysis = await analyzeTicketWithAI(newTicket.description);

    const ticket: Ticket = {
      id: `TK-${Math.floor(Math.random() * 10000)}`,
      title: newTicket.title || 'Service Request',
      description: newTicket.description,
      category: analysis.category,
      priority: analysis.priority,
      aiAnalysis: analysis.suggestion,
      status: TicketStatus.OPEN,
      dateCreated: new Date().toISOString().split('T')[0],
      vendor: 'Pending Assignment',
      location: newTicket.location || 'My Villa'
    };

    setTickets([ticket, ...tickets]);
    setIsAnalyzing(false);
    setIsFormOpen(false);
    setNewTicket({ title: '', description: '', location: '' });
  };

  const handleLocationSelect = (zoneId: string) => {
      const zone = MAP_ZONES.find(z => z.id === zoneId);
      if (zone) {
          setNewTicket({ ...newTicket, location: zone.name });
          setIsMapPickerOpen(false);
      }
  };

  const openRatingModal = (ticketId: string) => {
    setSelectedTicketId(ticketId);
    setRatingScore(0);
    setRatingComment('');
    setRatingModalOpen(true);
  };

  const submitRating = () => {
    if (!selectedTicketId) return;
    
    const updatedTickets = tickets.map(t => {
        if (t.id === selectedTicketId) {
            return { ...t, feedbackScore: ratingScore, feedbackComment: ratingComment };
        }
        return t;
    });
    
    setTickets(updatedTickets);
    setRatingModalOpen(false);
  };

  return (
    <div className="space-y-6 pb-20 relative">
      {/* Rating Modal */}
      <Modal 
        isOpen={ratingModalOpen} 
        onClose={() => setRatingModalOpen(false)} 
        title="Rate Service Quality"
      >
        <div className="space-y-6">
            <div className="text-center bg-neutral-800/50 p-6 rounded-xl border border-neutral-800">
                <p className="text-white font-medium mb-4">Ticket #{selectedTicketId}</p>
                <p className="text-neutral-400 mb-6 text-sm">Please rate the quality and speed of the resolution.</p>
                <div className="flex justify-center mb-4">
                    <div className="scale-150 p-2 bg-neutral-900 rounded-lg border border-neutral-800">
                        <StarRating rating={ratingScore} onRate={setRatingScore} />
                    </div>
                </div>
                <p className="text-sm font-bold text-gdev-gold min-h-[20px]">
                    {ratingScore === 5 ? "Excellent Service!" : ratingScore === 4 ? "Very Good" : ratingScore === 3 ? "Satisfactory" : ratingScore > 0 ? "Needs Improvement" : "Tap stars to rate"}
                </p>
            </div>
            
            <div>
                <label className="block text-sm text-neutral-400 mb-2">Additional Comments (Optional)</label>
                <TextArea 
                    value={ratingComment} 
                    onChange={(e) => setRatingComment(e.target.value)}
                    placeholder="E.g., The technician was polite and fast..."
                    rows={3}
                    className="bg-neutral-800 border-neutral-700"
                />
            </div>

            <Button onClick={submitRating} disabled={ratingScore === 0} className="w-full py-3 text-base">
                Submit Feedback
            </Button>
        </div>
      </Modal>

      {isMapPickerOpen && (
          <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 backdrop-blur-sm">
              <div className="bg-neutral-900 w-full max-w-5xl h-[85vh] rounded-2xl border border-neutral-800 flex flex-col shadow-2xl animate-in zoom-in-95">
                  <div className="p-4 border-b border-neutral-800 flex justify-between items-center">
                      <div>
                        <h3 className="text-white font-serif text-xl">Select Location</h3>
                        <p className="text-xs text-neutral-400">Tap a zone on the New Giza map</p>
                      </div>
                      <button onClick={() => setIsMapPickerOpen(false)} className="p-2 hover:bg-neutral-800 rounded-full transition-colors text-neutral-400 hover:text-white"><X/></button>
                  </div>
                  <div className="flex-1 overflow-hidden p-4 bg-neutral-950">
                      <DigitalTwin isSelectMode={true} onSelectZone={handleLocationSelect} />
                  </div>
              </div>
          </div>
      )}

      <div className="flex justify-between items-center">
        <div>
            <h2 className="text-2xl font-serif text-white">Services</h2>
            <p className="text-neutral-400">Maintenance & Housekeeping</p>
        </div>
        <Button onClick={() => setIsFormOpen(!isFormOpen)} variant={isFormOpen ? 'secondary' : 'primary'}>
            {isFormOpen ? 'Close Form' : 'New Request'}
        </Button>
      </div>

      {isFormOpen && (
        <Card title="Create New Request" className="border-gdev-gold/30 animate-in slide-in-from-top-4 shadow-2xl shadow-gdev-gold/5">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            <div>
                <label className="text-xs text-neutral-500 mb-2 block uppercase tracking-wider font-bold">Quick Category</label>
                <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
                    {quickCategories.map(cat => (
                        <button 
                            key={cat}
                            type="button"
                            onClick={() => setNewTicket({...newTicket, title: `${cat} Issue`})}
                            className={`px-4 py-2 rounded-lg text-sm border transition-all whitespace-nowrap ${newTicket.title.includes(cat) ? 'bg-gdev-gold text-black border-gdev-gold font-medium shadow-lg scale-105' : 'bg-neutral-800 border-neutral-700 text-neutral-400 hover:bg-neutral-700'}`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            <div>
              <label className="text-xs text-neutral-500 mb-2 block uppercase tracking-wider font-bold">Issue Description</label>
              <Input 
                value={newTicket.description} 
                onChange={e => setNewTicket({...newTicket, description: e.target.value})}
                placeholder="Describe the problem in detail..."
                required
                className="bg-neutral-950 border-neutral-800 h-12"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-3">
                 <button type="button" className="py-4 rounded-xl border border-dashed border-neutral-700 text-neutral-500 flex flex-col items-center justify-center gap-2 hover:border-gdev-gold hover:text-gdev-gold transition-colors bg-neutral-900/50 hover:bg-neutral-900">
                    <Camera className="w-5 h-5" /> <span className="text-xs">Attach Photo</span>
                 </button>
                 <button 
                    type="button" 
                    onClick={() => setIsMapPickerOpen(true)}
                    className={`py-4 rounded-xl border border-dashed text-neutral-500 flex flex-col items-center justify-center gap-2 hover:border-gdev-gold transition-colors bg-neutral-900/50 hover:bg-neutral-900
                    ${newTicket.location ? 'border-gdev-gold text-gdev-gold bg-gdev-gold/5' : 'border-neutral-700'}`}
                 >
                    <MapPin className="w-5 h-5" /> <span className="text-xs">{newTicket.location || 'Select Map Location'}</span>
                 </button>
            </div>

            <div className="flex justify-end border-t border-neutral-800 pt-4">
                <Button type="submit" disabled={isAnalyzing} className="w-full md:w-auto min-w-[160px]">
                    {isAnalyzing ? 'AI Analyzing...' : 'Submit Request'}
                </Button>
            </div>
          </form>
        </Card>
      )}

      <div className="grid gap-4">
        <h3 className="text-lg font-serif text-white border-b border-neutral-800 pb-2 mt-4 flex items-center justify-between">
            <span>My Tickets</span>
            <span className="text-xs font-sans bg-neutral-800 px-2 py-1 rounded text-neutral-400">{tickets.length} Total</span>
        </h3>
        
        {tickets.map((ticket) => (
          <Card key={ticket.id} className="group hover:border-gdev-gold/30 transition-all duration-300 bg-neutral-900/80">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div className="flex-1 space-y-2">
                <div className="flex items-center gap-3">
                    <Badge color={
                        ticket.priority === TicketPriority.CRITICAL ? 'red' : 
                        ticket.priority === TicketPriority.HIGH ? 'orange' :
                        ticket.priority === TicketPriority.MEDIUM ? 'gold' : 'blue'
                    }>
                        {ticket.priority}
                    </Badge>
                    <span className="text-neutral-500 text-xs font-mono">#{ticket.id}</span>
                    {ticket.location && <span className="text-xs text-neutral-400 flex items-center gap-1"><MapPin className="w-3 h-3"/> {ticket.location}</span>}
                </div>
                
                <div>
                    <h3 className="text-lg font-semibold text-white group-hover:text-gdev-gold transition-colors">{ticket.title}</h3>
                    <p className="text-neutral-400 text-sm mt-1 line-clamp-2">{ticket.description}</p>
                </div>
                
                {ticket.aiAnalysis && (
                    <div className="inline-flex items-center gap-2 text-xs text-emerald-400 bg-emerald-900/10 border border-emerald-900/30 px-2 py-1 rounded">
                        <Wrench className="w-3 h-3" />
                        <span>AI: {ticket.aiAnalysis}</span>
                    </div>
                )}

                {/* Feedback Display - Only if rated */}
                {ticket.feedbackScore !== undefined && ticket.feedbackScore > 0 && (
                    <div className="mt-3 flex items-center gap-3 bg-gdev-gold/5 p-2 rounded border border-gdev-gold/10 w-fit">
                         <span className="text-xs text-neutral-400">Your Rating:</span>
                         <StarRating rating={ticket.feedbackScore} readonly />
                         {ticket.feedbackComment && <span className="text-xs text-neutral-500 italic border-l border-neutral-700 pl-2">"{ticket.feedbackComment}"</span>}
                    </div>
                )}
              </div>
              
              <div className="flex flex-col items-end gap-3 w-full md:w-auto border-t md:border-t-0 border-neutral-800 pt-4 md:pt-0">
                <div className={`px-3 py-1.5 rounded-lg flex items-center gap-2 text-sm font-medium w-full md:w-auto justify-center
                    ${ticket.status === TicketStatus.RESOLVED ? 'bg-emerald-900/20 text-emerald-400 border border-emerald-900/50' : 'bg-neutral-800 text-neutral-300 border border-neutral-700'}`}>
                    {ticket.status === TicketStatus.RESOLVED ? <CheckCircle className="w-4 h-4"/> : <Clock className="w-4 h-4"/>}
                    {ticket.status}
                </div>
                
                <div className="text-right hidden md:block">
                    <p className="text-xs text-neutral-500">Assigned to</p>
                    <p className="text-sm text-neutral-300">{ticket.vendor || 'Pending...'}</p>
                </div>
                
                {/* Action Area */}
                {ticket.status === TicketStatus.RESOLVED ? (
                    !ticket.feedbackScore ? (
                        <Button 
                            variant="primary" 
                            className="w-full md:w-auto text-xs h-9 animate-pulse"
                            onClick={() => openRatingModal(ticket.id)}
                        >
                            <Star className="w-3 h-3 mr-1 fill-black" /> Rate Service
                        </Button>
                    ) : (
                        <span className="text-xs text-gdev-gold flex items-center gap-1"><CheckCircle className="w-3 h-3"/> Feedback Sent</span>
                    )
                ) : (
                     <Button variant="outline" className="w-full md:w-auto text-xs h-9 border-neutral-700 text-neutral-400">
                        View Details <ChevronRight className="w-3 h-3 ml-1" />
                    </Button>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Services;