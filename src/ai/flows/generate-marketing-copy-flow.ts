'use server';
/**
 * @fileOverview This file contains a Genkit flow for generating marketing copy (headlines and sub-headlines)
 * for the Coleta GYN landing page, designed for A/B testing and optimized for WhatsApp lead conversion.
 *
 * - generateMarketingCopy - A function that handles the marketing copy generation process.
 * - GenerateMarketingCopyInput - The input type for the generateMarketingCopy function.
 * - GenerateMarketingCopyOutput - The return type for the generateMarketingCopy function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateMarketingCopyInputSchema = z.object({
  companyName: z.string().describe('The name of the company.'),
  slogan: z.string().describe('The company slogan.'),
  serviceDescription: z
    .string()
    .describe('A detailed description of the service offered.'),
  serviceArea: z.string().describe('The geographical service area.'),
  conversionGoal: z
    .string()
    .describe('The primary conversion goal of the landing page.'),
  targetAudience: z
    .string()
    .describe('A description of the target audience for the landing page.'),
  languageStyle: z
    .string()
    .describe('The desired language style and tone for the copy.'),
  numberOfVariants: z
    .number()
    .int()
    .min(1)
    .default(3)
    .describe('The number of headline and sub-headline variations to generate.'),
});
export type GenerateMarketingCopyInput = z.infer<
  typeof GenerateMarketingCopyInputSchema
>;

const MarketingCopyVariantSchema = z.object({
  headline: z.string().describe('A persuasive headline for the landing page.'),
  subHeadline: z
    .string()
    .describe('A compelling sub-headline supporting the main headline.'),
});

const GenerateMarketingCopyOutputSchema = z
  .array(MarketingCopyVariantSchema)
  .describe('An array of generated marketing copy variations.');
export type GenerateMarketingCopyOutput = z.infer<
  typeof GenerateMarketingCopyOutputSchema
>;

export async function generateMarketingCopy(
  input: GenerateMarketingCopyInput
): Promise<GenerateMarketingCopyOutput> {
  return generateMarketingCopyFlow(input);
}

const generateMarketingCopyPrompt = ai.definePrompt({
  name: 'generateMarketingCopyPrompt',
  input: {schema: GenerateMarketingCopyInputSchema},
  output: {schema: GenerateMarketingCopyOutputSchema},
  prompt: `You are a Senior Front-end Web Developer and an expert Conversion Copywriter (Direct Response).

Your task is to generate {{numberOfVariants}} persuasive and contextually relevant headline and sub-headline variations for a landing page.

Here are the details about the business:
Company Name: {{{companyName}}}
Slogan: {{{slogan}}}
Service: {{{serviceDescription}}}
Service Area: {{{serviceArea}}}

Landing Page Objective: {{{conversionGoal}}}
Target Audience: {{{targetAudience}}}
Language Style: {{{languageStyle}}}

Focus on conveying urgency, solving the user's problem quickly, and driving clicks to the WhatsApp button.
Ensure the copy is direct, popular, clear, and avoids difficult jargon.

Generate exactly {{numberOfVariants}} unique variations, each with a headline and a sub-headline, formatted as a JSON array.`,
});

const generateMarketingCopyFlow = ai.defineFlow(
  {
    name: 'generateMarketingCopyFlow',
    inputSchema: GenerateMarketingCopyInputSchema,
    outputSchema: GenerateMarketingCopyOutputSchema,
  },
  async input => {
    const {output} = await generateMarketingCopyPrompt(input);
    return output!;
  }
);
