"use client";

import React, { createContext, useContext, useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";

interface IAnalyticsContext {
  trackEvent: (name: string, properties?: Record<string, any>) => void;
}

const AnalyticsContext = createContext<IAnalyticsContext>({
  trackEvent: () => {},
});

export function AnalyticsProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Mock tracking of page views
  useEffect(() => {
    const url = `${pathname}${searchParams.toString() ? `?${searchParams.toString()}` : ""}`;
    console.info(`[Analytics Provider] Tracking page view: ${url}`);
    // Future integration code: window.gtag('config', 'GA_MEASUREMENT_ID', { page_path: url });
  }, [pathname, searchParams]);

  const trackEvent = (name: string, properties?: Record<string, any>) => {
    console.info(`[Analytics Provider] Tracking event "${name}":`, properties);
    // Future integration: window.gtag('event', name, properties);
  };

  return (
    <AnalyticsContext.Provider value={{ trackEvent }}>
      {children}
    </AnalyticsContext.Provider>
  );
}

export const useAnalytics = () => useContext(AnalyticsContext);
