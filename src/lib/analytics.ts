// Client-side analytics helpers
// Sets up standard function interfaces to track events on marketing and product nodes.

export const analytics = {
  // Google Analytics Pageview
  pageview: (url: string) => {
    if (typeof window !== "undefined" && (window as any).gtag) {
      (window as any).gtag("config", process.env.NEXT_PUBLIC_GA_ID, {
        page_path: url,
      });
    }
  },
  
  // Custom Analytics Event
  event: (action: string, { category, label, value }: { category?: string; label?: string; value?: number } = {}) => {
    if (typeof window !== "undefined" && (window as any).gtag) {
      (window as any).gtag("event", action, {
        event_category: category,
        event_label: label,
        value: value,
      });
    }
  },

  // Clarity integration trigger
  clarity: (actionName: string) => {
    if (typeof window !== "undefined" && (window as any).clarity) {
      (window as any).clarity("event", actionName);
    }
  }
};
