// Placeholder configurations for future Calendly widgets
// Handles pre-fill settings and styling tokens.

export interface ICalendlyOptions {
  url: string;
  prefill?: {
    name?: string;
    email?: string;
    customAnswers?: Record<string, string>;
  };
  pageSettings?: {
    backgroundColor?: string;
    hideEventTypeDetails?: boolean;
    hideLandingPageDetails?: boolean;
    primaryColor?: string;
    textColor?: string;
  };
}

export const calendlyConfig = {
  defaultEventUrl: process.env.NEXT_PUBLIC_CALENDLY_URL || "https://calendly.com/viktrylabs/scoping",
  getWidgetOptions: (userEmail?: string, userName?: string): ICalendlyOptions => {
    return {
      url: process.env.NEXT_PUBLIC_CALENDLY_URL || "https://calendly.com/viktrylabs/scoping",
      prefill: {
        email: userEmail || "",
        name: userName || "",
      },
      pageSettings: {
        backgroundColor: "030303",
        textColor: "f4f4f5",
        primaryColor: "8b5cf6",
      },
    };
  },
};
