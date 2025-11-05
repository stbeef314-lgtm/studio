'use server';
/**
 * @fileOverview Content Studio AI Generation flow for generating copy and design suggestions.
 *
 * - generateContent - A function that generates content suggestions.
 * - ContentStudioInput - The input type for the generateContent function.
 * - ContentStudioOutput - The return type for the generateContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ContentStudioInputSchema = z.object({
  channel: z.string().describe('The content channel (e.g., blog, ads, social media).'),
  topic: z.string().describe('The topic of the content.'),
  style: z.string().describe('The desired style of the content (e.g., professional, casual, humorous).'),
  keywords: z.string().describe('Relevant keywords for the content.'),
});
export type ContentStudioInput = z.infer<typeof ContentStudioInputSchema>;

const ContentStudioOutputSchema = z.object({
  copySuggestions: z.array(z.string()).describe('AI-generated copy suggestions.'),
  designSuggestions: z.array(z.string()).describe('AI-generated design suggestions.'),
  strategySuggestions: z.array(z.string()).describe('AI-generated strategy suggestions.'),
});
export type ContentStudioOutput = z.infer<typeof ContentStudioOutputSchema>;

export async function generateContent(input: ContentStudioInput): Promise<ContentStudioOutput> {
  return contentStudioFlow(input);
}

const prompt = ai.definePrompt({
  name: 'contentStudioPrompt',
  input: {schema: ContentStudioInputSchema},
  output: {schema: ContentStudioOutputSchema},
  prompt: `You are an AI-powered content studio assistant. Your goal is to provide high-quality copy, design, and strategy suggestions for various content channels.

  Channel: {{{channel}}}
  Topic: {{{topic}}}
  Style: {{{style}}}
  Keywords: {{{keywords}}}

  Generate copy suggestions, design suggestions, and strategy suggestions based on the provided information.

  Output should be structured as:
  {
    "copySuggestions": ["suggestion1", "suggestion2", ...],
    "designSuggestions": ["suggestion1", "suggestion2", ...],
    "strategySuggestions": ["suggestion1", "suggestion2", ...]
  }
  `,
});

const contentStudioFlow = ai.defineFlow(
  {
    name: 'contentStudioFlow',
    inputSchema: ContentStudioInputSchema,
    outputSchema: ContentStudioOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
