import { z } from 'zod';

export const newsletterSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
});

export type NewsletterData = z.infer<typeof newsletterSchema>;

export async function subscribeNewsletter(data: NewsletterData) {
  // Validate the data on the "server"
  const validatedData = newsletterSchema.parse(data);
  
  // Simulate network delay and email service integration (e.g., Mailchimp/Resend)
  await new Promise((resolve) => setTimeout(resolve, 1000));
  
  console.log("Mock Newsletter Subscription:", validatedData);
  
  return { success: true, message: "You're on the list! 📩" };
}
