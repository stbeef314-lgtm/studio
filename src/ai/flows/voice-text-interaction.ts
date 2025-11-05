'use server';

/**
 * @fileOverview Allows users to interact with the platform using both voice and text.
 *
 * - voiceTextInteraction - A function that handles the interaction process.
 * - VoiceTextInteractionInput - The input type for the voiceTextInteraction function.
 * - VoiceTextInteractionOutput - The return type for the voiceTextInteraction function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const VoiceTextInteractionInputSchema = z.object({
  textInput: z.string().optional().describe('Text input from the user.'),
  audioDataUri: z
    .string()
    .optional()
    .describe(
      'Audio input from the user as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' /* The proper data URI format */
    ),
});
export type VoiceTextInteractionInput = z.infer<typeof VoiceTextInteractionInputSchema>;

const VoiceTextInteractionOutputSchema = z.object({
  responseText: z.string().describe('Text response from the AI.'),
  responseAudio: z.string().optional().describe('Audio response from the AI as a data URI.'),
});
export type VoiceTextInteractionOutput = z.infer<typeof VoiceTextInteractionOutputSchema>;

export async function voiceTextInteraction(input: VoiceTextInteractionInput): Promise<VoiceTextInteractionOutput> {
  return voiceTextInteractionFlow(input);
}

const voiceTextInteractionPrompt = ai.definePrompt({
  name: 'voiceTextInteractionPrompt',
  input: {schema: VoiceTextInteractionInputSchema},
  output: {schema: VoiceTextInteractionOutputSchema},
  prompt: `You are Stark AI, a personal digital intelligence. Respond to the user's input, which may be text, voice, or both.\n\n{% if textInput %}Text Input: {{{textInput}}}\n{% endif %}
{% if audioDataUri %}Voice Input: {{media url=audioDataUri}}\n{% endif %}`,
});

const voiceTextInteractionFlow = ai.defineFlow(
  {
    name: 'voiceTextInteractionFlow',
    inputSchema: VoiceTextInteractionInputSchema,
    outputSchema: VoiceTextInteractionOutputSchema,
  },
  async input => {
    const {output} = await voiceTextInteractionPrompt(input);
    return output!;
  }
);
