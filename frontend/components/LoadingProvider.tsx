'use client';

import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';

interface LoadingContextType {
  isLoading: boolean;
  setLoading: (loading: boolean) => void;
}

const LoadingContext = createContext<LoadingContextType | undefined>(undefined);

export function useLoading() {
  const context = useContext(LoadingContext);
  if (!context) {
    throw new Error('useLoading must be used within a LoadingProvider');
  }
  return context;
}

export function LoadingProvider({ children }: { children: ReactNode }) {
  const [isLoading, setIsLoading] = useState(false);
  const [pendingLoading, setPendingLoading] = useState(false);

  const setLoading = useCallback((loading: boolean) => {
    if (loading) {
      // Set pending state immediately, but delay showing the actual loader
      setPendingLoading(true);
    } else {
      // Clear immediately when navigation completes
      setPendingLoading(false);
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!pendingLoading) {
      return;
    }

    // Delay showing the loader by 120ms to avoid flicker on fast navigations
    const showTimer = setTimeout(() => {
      setIsLoading(true);
    }, 120);

    // Safety timeout: auto-hide after 10 seconds if navigation stalls
    const safetyTimer = setTimeout(() => {
      setIsLoading(false);
      setPendingLoading(false);
    }, 10000);

    return () => {
      clearTimeout(showTimer);
      clearTimeout(safetyTimer);
    };
  }, [pendingLoading]);

  return (
    <LoadingContext.Provider value={{ isLoading, setLoading }}>
      {children}
    </LoadingContext.Provider>
  );
}
