import { z } from 'zod';

export const contactFormSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  company: z.string().min(1, "Company name is required"),
  email: z.string().email("Please enter a valid email address").refine((email) => {
    const freeProviders = ['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com', 'aol.com'];
    const domain = email.split('@')[1]?.toLowerCase();
    return !freeProviders.includes(domain);
  }, {
    message: "Please use your business email address",
  }),
  phone: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters long"),
  terms: z.literal(true, {
    errorMap: () => ({ message: "You must accept the terms" })
  })
});

export type ContactFormData = z.infer<typeof contactFormSchema>;

export async function submitContactForm(data: ContactFormData) {
  // Validate the data on the "server"
  const validatedData = contactFormSchema.parse(data);
  
  // Simulate network delay and email service integration (e.g., Resend/SendGrid)
  await new Promise((resolve) => setTimeout(resolve, 1500));
  
  console.log("Mock Email Sent to Sales Team:", validatedData);
  
  return { success: true, message: "Thank you! Our team will reach out to you within 2 hours." };
}
