import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { HistoryProvider } from './app/history';
import { AppRoutes } from './app/routes';
import { registerSW } from 'virtual:pwa-register';
import { RefreshCw, X } from 'lucide-react';
import './index.css';

const PwaUpdateToast: React.FC = () => {
  const [needRefresh, setNeedRefresh] = useState(false);
  const [updateSW, setUpdateSW] = useState<(() => Promise<void>) | null>(null);

  React.useEffect(() => {
    const update = registerSW({
      onNeedRefresh() {
        setNeedRefresh(true);
      },
      onOfflineReady() {
        console.log('App ready to work offline');
      },
    });
    setUpdateSW(() => update);
  }, []);

  if (!needRefresh) return null;

  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 rounded-2xl bg-slate-900 text-white dark:bg-white dark:text-slate-900 px-4 py-3 shadow-2xl border border-slate-700 animate-in fade-in slide-in-from-top-4 duration-200">
      <RefreshCw className="h-4 w-4 animate-spin text-blue-400 dark:text-blue-600" />
      <span className="text-xs font-semibold">New curriculum update available!</span>
      <button
        type="button"
        onClick={() => updateSW && updateSW()}
        className="rounded-lg bg-blue-600 text-white px-2.5 py-1 text-xs font-bold hover:bg-blue-700 transition-colors"
      >
        Reload
      </button>
      <button
        type="button"
        onClick={() => setNeedRefresh(false)}
        className="text-slate-400 hover:text-white dark:hover:text-slate-900"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <HistoryProvider>
        <AppRoutes />
        <PwaUpdateToast />
      </HistoryProvider>
    </BrowserRouter>
  );
};

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
