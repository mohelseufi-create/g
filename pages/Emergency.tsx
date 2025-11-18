import React, { useState } from 'react';
import { Phone, Flame, HeartPulse, ShieldAlert, Droplets, Mic, AlertTriangle, Camera } from 'lucide-react';
import { Card, Button, Badge } from '../components/UIComponents';
import { EMERGENCY_TYPES, MOCK_CAMERAS } from '../constants';
import { chatWithGAssist } from '../services/geminiService';

const Emergency: React.FC = () => {
  const [activeEmergency, setActiveEmergency] = useState<string | null>(null);
  const [aiGuidance, setAiGuidance] = useState<string>('');
  const [isCalling, setIsCalling] = useState(false);
  const [showCameras, setShowCameras] = useState(false);

  // Mock role check (in real app, pass prop)
  const isManager = true; 

  const handleEmergencyClick = async (typeId: string) => {
    setActiveEmergency(typeId);
    const type = EMERGENCY_TYPES.find(t => t.id === typeId);
    
    setAiGuidance("Connecting to Emergency Response System...");
    const instruction = await chatWithGAssist([], `I have a ${type?.label} emergency. What should I do immediately?`, 'emergency');
    setAiGuidance(instruction);
    
    setTimeout(() => setIsCalling(true), 2000);
    if(isManager) setShowCameras(true);
  };

  const iconMap: any = {
    Flame: Flame,
    HeartPulse: HeartPulse,
    ShieldAlert: ShieldAlert,
    Droplets: Droplets
  };

  return (
    <div className="min-h-full flex flex-col items-center justify-center animate-in fade-in duration-300 p-4 pb-20">
      
      {!activeEmergency ? (
        <div className="w-full max-w-4xl space-y-8 text-center">
             <div className="mb-8">
                <div className="inline-block p-4 rounded-full bg-red-500/10 border border-red-500/50 mb-4">
                    <AlertTriangle className="w-12 h-12 text-red-500 animate-pulse" />
                </div>
                <h1 className="text-4xl font-serif text-white">Emergency Assistance</h1>
                <p className="text-neutral-400 mt-2">Press a button below to instantly alert security and get AI guidance.</p>
             </div>

             <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {EMERGENCY_TYPES.map(type => {
                    const Icon = iconMap[type.iconName];
                    return (
                        <button
                            key={type.id}
                            onClick={() => handleEmergencyClick(type.id)}
                            className={`group relative overflow-hidden h-40 rounded-2xl border-2 border-neutral-800 hover:border-red-500 transition-all duration-300 flex flex-col items-center justify-center gap-3 ${type.color.replace('bg-', 'bg-opacity-20 hover:bg-opacity-30 bg-')}`}
                        >
                            <div className={`p-3 rounded-full ${type.color} text-white`}>
                                <Icon className="w-8 h-8" />
                            </div>
                            <span className="text-xl font-bold text-white tracking-wide">{type.label}</span>
                            <div className="absolute inset-0 bg-red-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </button>
                    )
                })}
             </div>

             {isManager && (
                 <div className="mt-12 border-t border-neutral-800 pt-8">
                     <h3 className="text-white font-serif text-xl mb-4 flex items-center justify-center gap-2"><Camera className="w-5 h-5" /> Live Security Feeds</h3>
                     <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                         {MOCK_CAMERAS.map(cam => (
                             <div key={cam.id} className="relative bg-black rounded-lg overflow-hidden border border-neutral-800 group">
                                 <img src={cam.feedUrl} alt={cam.location} className="w-full h-32 object-cover opacity-60 group-hover:opacity-100 transition-opacity" />
                                 <div className="absolute top-2 left-2 bg-black/60 px-2 py-1 rounded text-[10px] text-white flex items-center gap-1">
                                     <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" /> LIVE
                                 </div>
                                 <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black to-transparent text-xs text-white">
                                     {cam.location}
                                 </div>
                             </div>
                         ))}
                     </div>
                 </div>
             )}
        </div>
      ) : (
        <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Panel: Status & AI */}
            <div className="bg-red-900/20 border border-red-500 rounded-2xl p-8 text-center relative overflow-hidden flex flex-col justify-center">
                <div className="absolute inset-0 bg-red-500/5 animate-pulse" />
                <div className="relative z-10">
                    <h2 className="text-3xl font-bold text-white mb-2">Alert Sent!</h2>
                    <p className="text-red-400 font-mono text-lg mb-6">Security Team Dispatching to Location</p>
                    
                    <Card className="bg-black/50 border-red-500/30 mb-6 text-left">
                        <div className="flex items-start gap-4">
                            <div className="p-2 bg-gdev-gold rounded-lg shrink-0">
                                <Mic className="w-6 h-6 text-black" />
                            </div>
                            <div>
                                <h4 className="text-gdev-gold font-bold mb-1">G-Assist Emergency Guide</h4>
                                <p className="text-white text-lg leading-relaxed whitespace-pre-line">
                                    {aiGuidance}
                                </p>
                            </div>
                        </div>
                    </Card>

                    <div className="flex gap-4 justify-center">
                         <Button 
                            className="bg-red-600 hover:bg-red-700 w-48 h-14 text-lg"
                            onClick={() => alert('Connecting to 24/7 Security Line...')}
                         >
                            <Phone className="w-5 h-5" />
                            {isCalling ? 'Connecting...' : 'Call Now'}
                         </Button>
                         <Button 
                            variant="secondary" 
                            className="h-14"
                            onClick={() => setActiveEmergency(null)}
                         >
                            Stand Down
                         </Button>
                    </div>
                </div>
            </div>

            {/* Right Panel: Manager View (Cameras) */}
            <div className="space-y-4">
                <h3 className="text-white font-medium">Nearest Camera Feeds</h3>
                <div className="grid grid-cols-1 gap-4 h-full">
                    {MOCK_CAMERAS.slice(0, 2).map((cam, i) => (
                        <div key={cam.id} className="relative bg-black rounded-xl overflow-hidden border border-red-500/50 h-48">
                            <img src={cam.feedUrl} alt={cam.location} className="w-full h-full object-cover" />
                            <div className="absolute top-4 left-4 bg-red-600 px-3 py-1 rounded text-xs text-white font-bold animate-pulse">
                                EMERGENCY OVERRIDE ACTIVE
                            </div>
                            <div className="absolute bottom-4 left-4 text-white font-mono bg-black/50 px-2 rounded">
                                CAM-0{i+1} • {cam.location}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
      )}
    </div>
  );
};

export default Emergency;