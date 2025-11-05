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
import wav from 'wav';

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

async function toWav(
  pcmData: Buffer,
  channels = 1,
  rate = 24000,
  sampleWidth = 2
): Promise<string> {
  return new Promise((resolve, reject) => {
    const writer = new wav.Writer({
      channels,
      sampleRate: rate,
      bitDepth: sampleWidth * 8,
    });

    let bufs = [] as any[];
    writer.on('error', reject);
    writer.on('data', function (d) {
      bufs.push(d);
    });
    writer.on('end', function () {
      resolve(Buffer.concat(bufs).toString('base64'));
    });

    writer.write(pcmData);
    writer.end();
  });
}

const voiceTextInteractionFlow = ai.defineFlow(
  {
    name: 'voiceTextInteractionFlow',
    inputSchema: VoiceTextInteractionInputSchema,
    outputSchema: VoiceTextInteractionOutputSchema,
  },
  async input => {
    const {output} = await voiceTextInteractionPrompt(input);

    //If there is a text response, synthesize it to speech
    if (output?.responseText) {
      const {media} = await ai.generate({
        model: 'googleai/gemini-2.5-flash-preview-tts',
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: {voiceName: 'Algenib'},
            },
          },
        },
        prompt: output.responseText,
      });

      if (media) {
        const audioBuffer = Buffer.from(
          media.url.substring(media.url.indexOf(',') + 1),
          'base64'
        );
        output.responseAudio = 'data:audio/wav;base64,' + (await toWav(audioBuffer));
      }
    }

    return output!;
  }
);

