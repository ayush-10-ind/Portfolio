// Placeholder client for future Supabase integration
// Configured to initialize once keys are present in environment variables.

export interface ISupabaseClient {
  fetchProjects: () => Promise<any[]>;
  submitContactForm: (data: Record<string, any>) => Promise<boolean>;
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://placeholder-project.supabase.co";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "placeholder-key";

export const supabaseMock: ISupabaseClient = {
  fetchProjects: async () => {
    console.info("[Supabase Client] Mocking fetchProjects call");
    return [];
  },
  submitContactForm: async (data) => {
    console.info("[Supabase Client] Mocking submitContactForm payload:", data);
    return true;
  },
};
