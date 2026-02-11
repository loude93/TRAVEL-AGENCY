import { useState } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Clients from './pages/Clients';
import Packages from './pages/Packages';
import Quotations from './pages/Quotations';

const views = {
  Dashboard,
  Clients,
  Packages,
  Quotations,
};

export default function App() {
  const [activeView, setActiveView] = useState('Dashboard');
  const ActivePage = views[activeView];

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <Navbar />
      <div className="mx-auto flex max-w-7xl gap-4 p-4">
        <Sidebar activeView={activeView} onNavigate={setActiveView} />
        <main className="flex-1 rounded-xl bg-white p-6 shadow">
          <ActivePage />
        </main>
      </div>
    </div>
  );
}
