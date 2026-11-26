import React, { createContext, useContext, useEffect, useRef, useState, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

interface OverlayContextType {
  activeOverlay: string | null;
  openOverlay: (name: string, data?: any) => void;
  closeOverlay: () => void;
  overlayData: any;
  showExitToast: boolean;
}

const OverlayContext = createContext<OverlayContextType>({
  activeOverlay: null,
  openOverlay: () => {},
  closeOverlay: () => {},
  overlayData: null,
  showExitToast: false,
});

export const useOverlay = () => useContext(OverlayContext);

const scrollPositions = new Map<string, number>();

export const HistoryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [activeOverlay, setActiveOverlay] = useState<string | null>(null);
  const [overlayData, setOverlayData] = useState<any>(null);
  const [showExitToast, setShowExitToast] = useState(false);
  const lastExitPressRef = useRef<number>(0);
  const isNavigatingOverlayRef = useRef(false);

  // Scroll restoration
  useEffect(() => {
    // Save current scroll on unmount/route change
    return () => {
      scrollPositions.set(location.key, window.scrollY);
    };
  }, [location.key]);

  useEffect(() => {
    const saved = scrollPositions.get(location.key);
    if (saved !== undefined) {
      window.scrollTo(0, saved);
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.pathname, location.key]);

  // Root guard on Home ('/') with double-back to exit
  useEffect(() => {
    if (location.pathname !== '/') return;

    // Push a sentinel state on home if not already present
    if (!window.history.state?.sentinel) {
      window.history.pushState({ sentinel: true, root: true }, '');
    }

    const handlePopState = (e: PopStateEvent) => {
      if (activeOverlay) {
        // Overlay popstate handled by overlay effect
        return;
      }

      if (location.pathname === '/') {
        const now = Date.now();
        if (now - lastExitPressRef.current < 2000) {
          // Second press within 2s - allow exit
          setShowExitToast(false);
          window.history.back();
        } else {
          // First press - intercept and prompt
          lastExitPressRef.current = now;
          setShowExitToast(true);
          // Push sentinel back so app doesn't exit
          window.history.pushState({ sentinel: true, root: true }, '');
          setTimeout(() => {
            setShowExitToast(false);
          }, 2000);
        }
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, [location.pathname, activeOverlay]);

  // Overlays back-button handling
  useEffect(() => {
    const handleOverlayPop = (e: PopStateEvent) => {
      if (activeOverlay && !e.state?.overlay) {
        // Pop was triggered by hardware back button, close overlay without another history.back
        isNavigatingOverlayRef.current = true;
        setActiveOverlay(null);
        setOverlayData(null);
        setTimeout(() => {
          isNavigatingOverlayRef.current = false;
        }, 50);
      }
    };

    window.addEventListener('popstate', handleOverlayPop);
    return () => window.removeEventListener('popstate', handleOverlayPop);
  }, [activeOverlay]);

  const openOverlay = useCallback((name: string, data?: any) => {
    setActiveOverlay(name);
    setOverlayData(data || null);
    // Push an overlay history entry so back button will close it
    window.history.pushState({ overlay: name }, '');
  }, []);

  const closeOverlay = useCallback(() => {
    if (!activeOverlay) return;
    if (window.history.state?.overlay === activeOverlay) {
      window.history.back();
    } else {
      setActiveOverlay(null);
      setOverlayData(null);
    }
  }, [activeOverlay]);

  // Redirect legacy hash links like #chapterId/topicId to BrowserRouter
  useEffect(() => {
    const hash = window.location.hash;
    if (hash && hash.startsWith('#')) {
      const parts = hash.slice(1).split('/');
      if (parts.length >= 2) {
        const [ch, top] = parts;
        if (ch && top) {
          navigate(`/sem/1/cprog101/ch/${ch}/topic/${top}`, { replace: true });
        }
      }
    }
  }, [navigate]);

  return (
    <OverlayContext.Provider
      value={{
        activeOverlay,
        openOverlay,
        closeOverlay,
        overlayData,
        showExitToast,
      }}
    >
      {children}
    </OverlayContext.Provider>
  );
};
