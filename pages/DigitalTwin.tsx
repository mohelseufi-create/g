import React, { useState } from 'react';
import { MAP_ZONES, MOCK_TICKETS } from '../constants';
import { Card, MapMarker, Badge, Button } from '../components/UIComponents';
import { Thermometer, Zap, Activity, Users, Layers, Map as MapIcon, Ticket as TicketIcon } from 'lucide-react';

interface DigitalTwinProps {
    isSelectMode?: boolean;
    onSelectZone?: (zoneId: string) => void;
}

const DigitalTwin: React.FC<DigitalTwinProps> = ({ isSelectMode = false, onSelectZone }) => {
  const [selectedZoneId, setSelectedZoneId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'ISSUES' | 'DENSITY'>('ISSUES');
  const [mapStyle, setMapStyle] = useState<'SCHEMATIC' | 'SATELLITE'>('SATELLITE');
  
  const selectedZone = MAP_ZONES.find(z => z.id === selectedZoneId);
  const zoneTickets = MOCK_TICKETS.filter(t => selectedZone && t.location?.includes(selectedZone.name));

  const handleZoneClick = (id: string) => {
      if (isSelectMode && onSelectZone) {
          onSelectZone(id);
      } else {
          setSelectedZoneId(id);
      }
  };

  // New Giza Satellite Style Background
  const satelliteBg = "url('https://images.unsplash.com/photo-1524813648861-42e8c97f3371?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')";
  
  return (
    <div className="h-full flex flex-col md:flex-row gap-6 animate-in fade-in">
      
      {/* Map View */}
      <div className="flex-1 relative bg-neutral-900 rounded-2xl border border-neutral-800 overflow-hidden shadow-2xl group min-h-[500px] transition-all duration-500">
        
        {/* Map Background Layer */}
        <div 
            className="absolute inset-0 transition-all duration-700 ease-in-out"
            style={{ 
                backgroundImage: mapStyle === 'SATELLITE' ? satelliteBg : 'radial-gradient(#333 1px, transparent 1px)',
                backgroundSize: mapStyle === 'SATELLITE' ? 'cover' : '20px 20px',
                backgroundPosition: 'center',
                filter: mapStyle === 'SATELLITE' ? 'brightness(0.6) contrast(1.1)' : 'none',
                backgroundColor: mapStyle === 'SATELLITE' ? '#000' : '#0f0f0f'
            }}
        />

        {/* Controls Overlay */}
        <div className="absolute top-4 left-4 z-10 flex flex-col gap-3">
            <div className="bg-black/80 backdrop-blur p-4 rounded-xl border border-neutral-800 shadow-xl">
                <h2 className="text-gdev-gold font-serif text-xl tracking-wide">New Giza Digital Twin</h2>
                <p className="text-xs text-neutral-400 mt-1">
                    {isSelectMode ? 'Select a location for your request' : 'Live Infrastructure & Crowd Monitor'}
                </p>
            </div>

            <div className="bg-black/80 backdrop-blur p-2 rounded-xl border border-neutral-800 flex gap-2 w-fit shadow-xl">
                <button 
                    onClick={() => setMapStyle('SCHEMATIC')}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-all ${mapStyle === 'SCHEMATIC' ? 'bg-gdev-gold text-black' : 'text-neutral-400 hover:text-white hover:bg-white/10'}`}
                >
                    <Layers className="w-4 h-4" /> Schematic
                </button>
                <button 
                    onClick={() => setMapStyle('SATELLITE')}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-all ${mapStyle === 'SATELLITE' ? 'bg-gdev-gold text-black' : 'text-neutral-400 hover:text-white hover:bg-white/10'}`}
                >
                    <MapIcon className="w-4 h-4" /> Satellite
                </button>
            </div>
        </div>

        {/* Legend / Filter Overlay */}
        {!isSelectMode && (
            <div className="absolute top-4 right-4 z-10 bg-black/80 backdrop-blur p-2 rounded-xl border border-neutral-800 flex gap-1">
                <button onClick={() => setViewMode('ISSUES')} className={`px-3 py-2 rounded-lg text-xs transition-all ${viewMode === 'ISSUES' ? 'bg-neutral-700 text-white' : 'text-neutral-400'}`}>
                    Issues
                </button>
                <button onClick={() => setViewMode('DENSITY')} className={`px-3 py-2 rounded-lg text-xs transition-all ${viewMode === 'DENSITY' ? 'bg-neutral-700 text-white' : 'text-neutral-400'}`}>
                    Crowd Density
                </button>
            </div>
        )}

        {/* Schematic Overlay (Only visible in schematic mode) */}
        {mapStyle === 'SCHEMATIC' && (
            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-30 stroke-neutral-700" strokeWidth="1">
                <path d="M 100 300 Q 400 100 700 300 T 1000 300" fill="none" strokeDasharray="10,5" />
                <rect x="18%" y="25%" width="10%" height="10%" fill="none" stroke="currentColor" />
                <rect x="68%" y="20%" width="10%" height="10%" fill="none" stroke="currentColor" />
                <circle cx="50%" cy="50%" r="50" fill="none" stroke="currentColor" />
            </svg>
        )}

        {/* Interactive Markers */}
        {MAP_ZONES.map(zone => (
            <div key={zone.id} className="absolute transform -translate-x-1/2 -translate-y-1/2 group/marker" style={{ left: `${zone.coordinates.x}%`, top: `${zone.coordinates.y}%` }}>
                
                {/* Label on hover */}
                <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-black/90 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover/marker:opacity-100 transition-opacity whitespace-nowrap pointer-events-none border border-neutral-800 z-20">
                    {zone.name}
                </div>

                {viewMode === 'ISSUES' ? (
                    <div className="relative">
                         <div className={`absolute -inset-4 rounded-full opacity-20 animate-pulse ${zone.status === 'Critical' ? 'bg-red-500' : zone.status === 'Warning' ? 'bg-yellow-500' : 'bg-emerald-500'}`}></div>
                         <MapMarker 
                            x={0}
                            y={0}
                            status={zone.status}
                            onClick={() => handleZoneClick(zone.id)}
                        />
                    </div>
                ) : (
                     <div 
                        onClick={() => handleZoneClick(zone.id)}
                        className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold cursor-pointer transition-all hover:scale-110 border-2 shadow-lg z-10
                        ${zone.density === 'BUSY' ? 'bg-red-600 border-red-400 text-white' : zone.density === 'MODERATE' ? 'bg-yellow-500 border-yellow-300 text-black' : 'bg-emerald-600 border-emerald-400 text-white'}`}
                     >
                        {zone.density?.charAt(0)}
                     </div>
                )}
            </div>
        ))}

        <div className="absolute bottom-4 right-4 text-[10px] text-white/60 font-mono bg-black/40 px-2 py-1 rounded">
            Satellite Data © 2024 Google • New Giza Layout
        </div>
      </div>

      {/* Details Sidebar - Only show if not in selection mode */}
      {!isSelectMode && (
      <div className="w-full md:w-96 flex-shrink-0">
        {selectedZone ? (
             <Card title={selectedZone.name} className="h-full border-l border-gdev-gold/30">
                <div className="space-y-6">
                    <div className="flex items-center gap-2 mb-4">
                        <Badge color={selectedZone.status === 'Critical' ? 'red' : selectedZone.status === 'Warning' ? 'orange' : 'green'}>
                            {selectedZone.status} Status
                        </Badge>
                        <span className="text-sm text-neutral-400">{selectedZone.type} Zone</span>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <div className="bg-neutral-800 p-3 rounded-lg">
                            <div className="flex items-center gap-2 text-neutral-400 mb-1">
                                <Thermometer className="w-4 h-4" /> Temp
                            </div>
                            <span className="text-xl font-mono text-white">{selectedZone.temperature}°C</span>
                        </div>
                        <div className="bg-neutral-800 p-3 rounded-lg">
                            <div className="flex items-center gap-2 text-neutral-400 mb-1">
                                <Users className="w-4 h-4" /> Crowd
                            </div>
                            <span className="text-xl font-mono text-white capitalize">{selectedZone.density?.toLowerCase()}</span>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-sm font-medium text-gdev-gold mb-3 border-b border-neutral-800 pb-2">Active Tickets in Area</h4>
                        {zoneTickets.length > 0 ? (
                            <div className="space-y-3">
                                {zoneTickets.map(t => (
                                    <div key={t.id} className="text-sm bg-neutral-800/50 p-3 rounded border border-neutral-800 hover:border-neutral-600 transition-colors">
                                        <div className="flex justify-between mb-1">
                                            <span className="text-white font-medium flex items-center gap-2">
                                                <TicketIcon className="w-3 h-3 text-neutral-500" /> {t.title}
                                            </span>
                                            <Badge color={t.priority === 'Critical' ? 'red' : 'gold'}>{t.priority}</Badge>
                                        </div>
                                        <p className="text-xs text-neutral-500 truncate pl-5">{t.description}</p>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="p-4 border border-dashed border-neutral-800 rounded text-center">
                                <p className="text-sm text-neutral-500 italic">No active tickets in this zone.</p>
                            </div>
                        )}
                    </div>

                    <div className="bg-neutral-900 p-4 rounded-lg border border-dashed border-neutral-700">
                        <h4 className="flex items-center gap-2 text-emerald-400 text-sm font-bold mb-2">
                            <Zap className="w-4 h-4" /> AI Optimization
                        </h4>
                        <p className="text-xs text-neutral-400 leading-relaxed">
                            HVAC efficiency in {selectedZone.name} is at 98%.
                            <br/>
                            <span className="text-emerald-600 mt-1 block">Recommendation: System is optimal.</span>
                        </p>
                    </div>
                </div>
             </Card>
        ) : (
            <Card className="h-full flex items-center justify-center text-center p-8 border-gdev-gold/10">
                <div>
                    <Activity className="w-12 h-12 text-neutral-700 mx-auto mb-4" />
                    <h3 className="text-lg text-neutral-300 font-medium">Interactive Zone Details</h3>
                    <p className="text-sm text-neutral-500 mt-2 max-w-[200px] mx-auto">Click on a map marker to view real-time sensor data, cameras, and maintenance tickets.</p>
                </div>
            </Card>
        )}
      </div>
      )}
    </div>
  );
};

export default DigitalTwin;