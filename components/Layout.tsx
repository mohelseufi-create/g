import React from 'react';
import { LayoutDashboard, MessageSquare, Wrench, Users, Shield, Settings, Menu, AlertTriangle, Map, Ticket as TicketIcon, Briefcase, ShoppingBag } from 'lucide-react';
import { ViewState, UserRole } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  currentView: ViewState;
  onNavigate: (view: ViewState) => void;
  role: UserRole;
  onToggleRole: () => void;
}

const SidebarItem: React.FC<{ 
  icon: any; 
  label: string; 
  active: boolean; 
  onClick: () => void;
  variant?: 'default' | 'danger';
}> = ({ icon: Icon, label, active, onClick, variant = 'default' }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 mb-1
    ${variant === 'danger' ? 'text-red-500 hover:bg-red-900/20 border border-transparent hover:border-red-900/50' : ''}
    ${active && variant === 'default'
      ? 'bg-gdev-gold text-black font-semibold shadow-[0_0_15px_rgba(212,175,55,0.3)]' 
      : active && variant === 'danger'
      ? 'bg-red-600 text-white shadow-lg'
      : !active && variant === 'default' ? 'text-neutral-400 hover:text-white hover:bg-neutral-800' : ''
    }`}
  >
    <Icon className={`w-5 h-5 ${active && variant === 'default' ? 'text-black' : variant === 'danger' && !active ? 'text-red-500' : active && variant === 'danger' ? 'text-white' : 'text-gdev-gold'}`} />
    <span className="tracking-wide">{label}</span>
  </button>
);

const Layout: React.FC<LayoutProps> = ({ children, currentView, onNavigate, role, onToggleRole }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  let NavItems = [];

  if (role === UserRole.RESIDENT) {
    NavItems = [
      { id: 'DASHBOARD', label: 'Home', icon: LayoutDashboard },
      { id: 'SERVICES', label: 'Services', icon: Wrench },
      { id: 'MARKETPLACE', label: 'Marketplace', icon: ShoppingBag },
      { id: 'DIGITAL_TWIN', label: 'Compound Map', icon: Map },
      { id: 'G-ASSIST', label: 'G-Assist AI', icon: MessageSquare },
      { id: 'EMERGENCY', label: 'Emergency', icon: AlertTriangle, variant: 'danger' },
    ];
  } else if (role === UserRole.MANAGER) {
    NavItems = [
      { id: 'MANAGER_DASHBOARD', label: 'Ops Center', icon: Briefcase },
      { id: 'DIGITAL_TWIN', label: 'Live Map', icon: Map },
      { id: 'ADMIN_TICKETS', label: 'Ticket Mgmt', icon: TicketIcon },
      { id: 'EMERGENCY', label: 'Emergency Alert', icon: AlertTriangle, variant: 'danger' },
    ];
  } else {
    NavItems = [
      { id: 'ADMIN', label: 'HQ Insights', icon: LayoutDashboard },
      { id: 'DIGITAL_TWIN', label: 'Digital Twin', icon: Map },
      { id: 'ADMIN_TICKETS', label: 'Tickets Ops', icon: TicketIcon },
      { id: 'G-ASSIST', label: 'AI Console', icon: MessageSquare },
    ];
  }

  return (
    <div className="flex h-screen bg-black overflow-hidden font-sans">
      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-72 bg-gdev-charcoal border-r border-neutral-800 transform transition-transform duration-300 ease-in-out
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} md:relative md:translate-x-0
      `}>
        <div className="h-full flex flex-col">
          {/* Logo Area */}
          <div className="p-8 border-b border-neutral-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-tr from-gdev-gold to-yellow-200 rounded-sm rotate-45 flex items-center justify-center shadow-[0_0_15px_rgba(212,175,55,0.4)]">
                <span className="text-black font-bold -rotate-45 text-xl">G</span>
              </div>
              <div>
                <h1 className="text-xl font-serif text-white tracking-wider font-bold leading-none">G-DEV</h1>
                <p className="text-[9px] text-gdev-gold tracking-[0.3em] uppercase mt-1">Development</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex-1 px-4 py-6 overflow-y-auto">
            <div className="mb-6 space-y-1">
                <p className="px-4 text-xs font-bold text-neutral-600 uppercase tracking-widest mb-4">Main Menu</p>
                {NavItems.map((item: any) => (
                <SidebarItem 
                    key={item.id}
                    icon={item.icon}
                    label={item.label}
                    active={currentView === item.id}
                    variant={item.variant}
                    onClick={() => {
                        onNavigate(item.id as ViewState);
                        setIsMobileMenuOpen(false);
                    }}
                />
                ))}
            </div>
          </div>

          {/* User Profile / Logout */}
          <div className="p-4 border-t border-neutral-800 bg-neutral-900/50">
             <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gdev-gold to-neutral-700 p-[1px]">
                    <img src={role === UserRole.RESIDENT ? "https://i.pravatar.cc/150?u=1" : role === UserRole.MANAGER ? "https://i.pravatar.cc/150?u=2" : "https://i.pravatar.cc/150?u=3"} alt="User" className="w-full h-full rounded-full object-cover border-2 border-black" />
                </div>
                <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white truncate">
                        {role === UserRole.RESIDENT ? 'Mr. Ali Ahmed' : role === UserRole.MANAGER ? 'Capt. Youssef' : 'HQ Operations'}
                    </p>
                    <p className="text-xs text-gdev-gold truncate">
                        {role === UserRole.RESIDENT ? 'Villa A-102' : role === UserRole.MANAGER ? 'Community Manager' : 'Admin Admin'}
                    </p>
                </div>
             </div>
             <button onClick={onToggleRole} className="w-full py-2 rounded border border-neutral-700 text-xs text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors flex items-center justify-center gap-2">
                <Shield className="w-3 h-3" /> Switch Role ({role === UserRole.RESIDENT ? 'Admin' : role === UserRole.ADMIN ? 'Manager' : 'Resident'})
             </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 h-full bg-gdev-black relative">
        {/* Mobile Header */}
        <header className="md:hidden h-16 border-b border-neutral-800 flex items-center px-4 justify-between bg-gdev-charcoal z-30">
            <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gdev-gold rounded-sm rotate-45 flex items-center justify-center">
                    <span className="text-black font-bold -rotate-45 text-xs">G</span>
                </div>
                <span className="font-serif text-white font-bold ml-1">G-DEV</span>
            </div>
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-white p-2">
                <Menu className="w-6 h-6" />
            </button>
        </header>

        <main className="flex-1 overflow-y-auto p-4 md:p-8 relative scroll-smooth">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none fixed" 
                style={{ backgroundImage: 'radial-gradient(#D4AF37 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
            </div>
            
            <div className="max-w-7xl mx-auto relative z-10 h-full flex flex-col">
                {children}
            </div>
        </main>
      </div>

      {/* Overlay for Mobile Sidebar */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/80 z-40 md:hidden backdrop-blur-sm transition-opacity"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </div>
  );
};

export default Layout;