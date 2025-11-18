import React, { useState } from 'react';
import Layout from './components/Layout';
import ResidentDashboard from './pages/ResidentDashboard';
import AdminDashboard from './pages/AdminDashboard';
import ManagerDashboard from './pages/ManagerDashboard';
import GAssist from './pages/GAssist';
import Services from './pages/Services';
import Emergency from './pages/Emergency';
import DigitalTwin from './pages/DigitalTwin';
import AdminTicketCenter from './pages/AdminTicketCenter';
import { ViewState, UserRole } from './types';
import { Card } from './components/UIComponents';
import { ShoppingBag, Coffee } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('DASHBOARD');
  const [userRole, setUserRole] = useState<UserRole>(UserRole.RESIDENT);

  const toggleRole = () => {
    if (userRole === UserRole.RESIDENT) setUserRole(UserRole.ADMIN);
    else if (userRole === UserRole.ADMIN) setUserRole(UserRole.MANAGER);
    else setUserRole(UserRole.RESIDENT);
    
    setCurrentView(userRole === UserRole.RESIDENT ? 'ADMIN' : userRole === UserRole.ADMIN ? 'MANAGER_DASHBOARD' : 'DASHBOARD');
  };

  const renderView = () => {
    // Common Views
    if (currentView === 'DIGITAL_TWIN') return <DigitalTwin />;
    if (currentView === 'G-ASSIST') return <GAssist />;
    if (currentView === 'EMERGENCY') return <Emergency />;

    // Role Specific Views
    if (userRole === UserRole.MANAGER) {
        switch (currentView) {
            case 'MANAGER_DASHBOARD': return <ManagerDashboard onNavigate={setCurrentView} />;
            case 'ADMIN_TICKETS': return <AdminTicketCenter />;
            default: return <ManagerDashboard onNavigate={setCurrentView} />;
        }
    }

    if (userRole === UserRole.ADMIN) {
        switch (currentView) {
            case 'ADMIN': return <AdminDashboard onNavigate={setCurrentView} />;
            case 'ADMIN_TICKETS': return <AdminTicketCenter />;
            default: return <AdminDashboard onNavigate={setCurrentView} />;
        }
    }

    // Resident Views
    switch (currentView) {
      case 'DASHBOARD': return <ResidentDashboard onChangeView={setCurrentView} />;
      case 'SERVICES': return <Services />;
      case 'MARKETPLACE': return (
          <div className="space-y-6 animate-in fade-in">
              <h2 className="text-2xl font-serif text-white">Community Marketplace</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <Card className="text-center p-6 hover:border-gdev-gold transition-colors cursor-pointer">
                      <ShoppingBag className="w-12 h-12 text-gdev-gold mx-auto mb-4" />
                      <h3 className="text-lg text-white font-medium">Grocery Delivery</h3>
                      <p className="text-sm text-neutral-400 mt-2">Fresh produce from Spinneys delivered in 30 mins.</p>
                  </Card>
                  <Card className="text-center p-6 hover:border-gdev-gold transition-colors cursor-pointer">
                      <Coffee className="w-12 h-12 text-gdev-gold mx-auto mb-4" />
                      <h3 className="text-lg text-white font-medium">F&B Orders</h3>
                      <p className="text-sm text-neutral-400 mt-2">Order from The Terrace Cafe or Pool Bar.</p>
                  </Card>
              </div>
          </div>
      );
      case 'COMMUNITY': 
        return (
            <div className="h-full flex flex-col gap-4">
                <h2 className="text-2xl font-serif text-white">Community Hub</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Card title="Latest News" className="h-64 flex items-center justify-center text-neutral-500">
                        Community Feed Loading...
                    </Card>
                    <Card title="Facility Booking" className="h-64 flex items-center justify-center text-neutral-500">
                        Booking System Loading...
                    </Card>
                </div>
            </div>
        );
      default: return <ResidentDashboard onChangeView={setCurrentView} />;
    }
  };

  return (
    <Layout 
      currentView={currentView} 
      onNavigate={setCurrentView} 
      role={userRole} 
      onToggleRole={toggleRole}
    >
      {renderView()}
    </Layout>
  );
};

export default App;