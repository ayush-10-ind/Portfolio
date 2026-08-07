// Placeholder client for future Resend transactional email services
// Handles interface parameters for scoping intakes and booking briefs.

export interface IEmailPayload {
  to: string;
  subject: string;
  html: string;
}

export const resendMock = {
  sendEmail: async (payload: IEmailPayload): Promise<{ success: boolean; id?: string }> => {
    console.info("[Resend Client] Dispatching mock email to:", payload.to);
    return { success: true, id: "mock_resend_email_id" };
  },
};
