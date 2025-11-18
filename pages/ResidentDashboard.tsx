import React, { useEffect, useState } from 'react';
import { QrCode, Calendar, ArrowRight, Bell, Sun, Wind, Droplets, Users, MapPin, Coffee, ShoppingBag } from 'lucide-react';
import { Card, Button, Badge } from '../components/UIComponents';
import { MOCK_EVENTS, MOCK_VISITORS, MOCK_AMENITIES } from '../constants';
import { generateSmartTips } from '../services/geminiService';

const ResidentDashboard: React.FC<{ onChangeView: (view: any) => void }> = ({ onChangeView }) => {
  const [tips, setTips] = useState<string[]>([]);

  useEffect(() => {
    generateSmartTips('Sunny, 32°C', 'Autumn').then(setTips);
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      
      {/* Welcome Banner */}
      <div className="relative rounded-2xl overflow-hidden h-72 bg-neutral-900 border border-neutral-800 group shadow-2xl">
        <img 
            src="https://images.unsplash.com/photo-1600596542815-3ad196bb4a7f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
            alt="Luxury Home" 
            className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gdev-black via-gdev-black/60 to-transparent" />
        <div className="absolute bottom-0 left-0 p-8 w-full">
            <div className="flex justify-between items-end">
                <div>
                    <p className="text-gdev-gold uppercase tracking-widest text-xs font-semibold mb-2">G-Development • The Capital</p>
                    <h1 className="text-4xl md:text-5xl font-serif text-white mb-2">Welcome Home, Mr. Ali</h1>
                    <p className="text-gray-300 max-w-lg text-sm">Your residence is secure. Air Quality is Good (AQI 42).</p>
                </div>
                <div className="hidden md:block text-right">
                     <div className="flex items-center gap-4 text-white/80 bg-black/30 backdrop-blur p-3 rounded-lg border border-white/10">
                        <div className="text-center px-2">
                            <Sun className="w-5 h-5 mx-auto mb-1 text-yellow-400" />
                            <span className="text-xs font-bold">32°C</span>
                        </div>
                        <div className="w-px h-8 bg-white/20" />
                        <div className="text-center px-2">
                            <Wind className="w-5 h-5 mx-auto mb-1 text-blue-400" />
                            <span className="text-xs font-bold">12km/h</span>
                        </div>
                        <div className="w-px h-8 bg-white/20" />
                        <div className="text-center px-2">
                            <Droplets className="w-5 h-5 mx-auto mb-1 text-cyan-400" />
                            <span className="text-xs font-bold">40%</span>
                        </div>
                     </div>
                </div>
            </div>
        </div>
      </div>

      {/* AI Smart Tips Widget */}
      <div className="bg-gradient-to-r from-neutral-900 to-neutral-800 border border-gdev-gold/20 rounded-xl p-4 flex flex-col md:flex-row items-center justify-between gap-4">
         <div className="flex items-center gap-3">
            <div className="p-2 bg-gdev-gold/20 rounded-full text-gdev-gold">
                <Sun className="w-6 h-6" />
            </div>
            <div>
                <h4 className="text-white font-medium">Smart Lifestyle Suggestions</h4>
                <p className="text-xs text-neutral-400">AI-curated based on crowd density & weather.</p>
            </div>
         </div>
         <div className="flex-1 flex flex-wrap gap-2 justify-center md:justify-end">
            {tips.length > 0 ? tips.map((tip, i) => (
                <span key={i} className="bg-black/40 border border-white/10 px-3 py-1 rounded-full text-xs text-neutral-300">
                    {tip}
                </span>
            )) : (
                <span className="text-xs text-neutral-500">Loading insights...</span>
            )}
         </div>
      </div>

      {/* Live Community Availability */}
      <div className="space-y-3">
        <div className="flex justify-between items-end">
            <h3 className="text-xl font-serif text-white">Live Community Status</h3>
            <Button variant="outline" className="text-xs h-8" onClick={() => onChangeView('DIGITAL_TWIN')}>View Full Map</Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {MOCK_AMENITIES.map(amenity => (
                <div key={amenity.id} className="bg-neutral-900 border border-neutral-800 rounded-xl p-4 flex items-center gap-4 hover:border-gdev-gold/30 transition-all">
                    <div className="w-16 h-16 rounded-lg bg-neutral-800 flex-shrink-0 overflow-hidden">
                        <img src={amenity.image} alt={amenity.name} className="w-full h-full object-cover opacity-80" />
                    </div>
                    <div className="flex-1 min-w-0">
                        <h4 className="text-white font-medium truncate">{amenity.name}</h4>
                        <div className="flex items-center gap-2 mt-1">
                            <div className={`w-2 h-2 rounded-full ${amenity.status === 'BUSY' ? 'bg-red-500' : amenity.status === 'MODERATE' ? 'bg-yellow-500' : 'bg-green-500'}`} />
                            <span className="text-xs text-neutral-400">{amenity.status === 'BUSY' ? 'High Traffic' : amenity.status === 'MODERATE' ? 'Moderate' : 'Not Crowded'}</span>
                        </div>
                        <div className="w-full bg-neutral-800 h-1 mt-2 rounded-full overflow-hidden">
                            <div className={`h-full rounded-full ${amenity.status === 'BUSY' ? 'bg-red-500' : amenity.status === 'MODERATE' ? 'bg-yellow-500' : 'bg-green-500'}`} style={{ width: `${amenity.occupancy}%` }} />
                        </div>
                    </div>
                </div>
            ))}
        </div>
      </div>

      {/* Quick Actions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Digital Access Card */}
        <Card className="col-span-1 md:col-span-1 bg-gradient-to-br from-neutral-800 to-neutral-900 border-gdev-gold/20 hover:border-gdev-gold/50 transition-colors relative overflow-hidden">
            <div className="absolute top-0 right-0 p-2">
                <Badge color="gold">Active</Badge>
            </div>
            <div className="flex flex-col items-center justify-center h-full py-6 text-center relative z-10">
                <div className="bg-white p-3 rounded-xl mb-4 shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                    <QrCode className="w-24 h-24 text-black" />
                </div>
                <h3 className="text-lg font-semibold text-white">Digital Key</h3>
                <p className="text-sm text-neutral-500 mb-4">Gate 4 • Clubhouse</p>
                <Button variant="outline" className="text-xs w-full">Share Guest Pass</Button>
            </div>
        </Card>

        {/* Visitors & Community */}
        <Card title="Expected Visitors" className="col-span-1 md:col-span-2">
            <div className="space-y-4 mt-2">
                {MOCK_VISITORS.map((v) => (
                    <div key={v.id} className="flex items-center justify-between p-3 bg-neutral-800/50 rounded-lg border border-neutral-800">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-neutral-700 flex items-center justify-center text-gdev-gold font-bold border border-neutral-600">
                                {v.name.charAt(0)}
                            </div>
                            <div>
                                <p className="font-medium text-white">{v.name}</p>
                                <p className="text-xs text-neutral-500">{v.date}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="font-mono text-gdev-gold bg-gdev-gold/10 px-2 py-1 rounded text-xs tracking-widest border border-gdev-gold/20">{v.accessCode}</span>
                            <Badge color={v.status === 'Approved' ? 'green' : v.status === 'Pending' ? 'gold' : 'blue'}>
                                {v.status}
                            </Badge>
                        </div>
                    </div>
                ))}
                <div className="flex gap-2 mt-2">
                    <Button variant="secondary" className="flex-1 text-xs" onClick={() => onChangeView('COMMUNITY')}>View All</Button>
                    <Button variant="primary" className="flex-1 text-xs">Pre-approve New</Button>
                </div>
            </div>
        </Card>
      </div>
      
      {/* Marketplace Teaser */}
      <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
              <h3 className="text-xl font-serif text-white mb-2">Concierge Services & Marketplace</h3>
              <p className="text-neutral-400 text-sm max-w-md">Order fresh groceries, book home cleaning, or reserve a tennis court directly from the app.</p>
          </div>
          <div className="flex gap-3">
              <Button variant="outline" onClick={() => onChangeView('MARKETPLACE')}>
                  <ShoppingBag className="w-4 h-4" /> Browse Services
              </Button>
              <Button variant="outline" onClick={() => onChangeView('MARKETPLACE')}>
                  <Coffee className="w-4 h-4" /> Order Food
              </Button>
          </div>
      </div>

      {/* Events & News */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Community Events" className="border-neutral-800">
            <div className="space-y-4">
                {MOCK_EVENTS.map(evt => (
                    <div key={evt.id} className="flex gap-4 items-center group cursor-pointer hover:bg-neutral-800/30 p-2 rounded-lg transition-colors">
                        <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 relative">
                            <img src={evt.image} alt={evt.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                        </div>
                        <div className="flex-1">
                            <h4 className="text-white font-medium group-hover:text-gdev-gold transition-colors">{evt.title}</h4>
                            <div className="flex items-center gap-2 text-xs text-neutral-400 mt-1">
                                <Calendar className="w-3 h-3" />
                                <span>{evt.date} • {evt.location}</span>
                            </div>
                        </div>
                        <Button variant="outline" className="w-8 h-8 p-0 rounded-full flex items-center justify-center border-neutral-700 text-neutral-400 hover:text-white">
                            <ArrowRight className="w-4 h-4" />
                        </Button>
                    </div>
                ))}
            </div>
        </Card>

        <Card title="Notifications" className="border-neutral-800">
            <div className="space-y-4">
                <div className="flex gap-3 items-start p-3 bg-gdev-gold/5 rounded-lg border border-gdev-gold/10">
                    <div className="mt-1 text-gdev-gold"><Bell className="w-5 h-5" /></div>
                    <div>
                        <p className="text-sm text-white font-medium">Pool Maintenance</p>
                        <p className="text-xs text-neutral-400 mt-1">Main pool closed for cleaning tomorrow 10 AM - 2 PM.</p>
                    </div>
                </div>
                <div className="flex gap-3 items-start p-3 hover:bg-neutral-800/50 rounded-lg transition-colors">
                    <div className="mt-1 text-blue-400"><Bell className="w-5 h-5" /></div>
                    <div>
                        <p className="text-sm text-white font-medium">Utility Bill Ready</p>
                        <p className="text-xs text-neutral-400 mt-1">October invoice generated. Total: EGP 3,450.</p>
                    </div>
                </div>
            </div>
        </Card>
      </div>
    </div>
  );
};

export default ResidentDashboard;