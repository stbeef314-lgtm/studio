'use server';

/**
 * @fileOverview AI-created workflows to automate complex tasks.
 *
 * - createAiWorkflow - A function that creates AI workflows based on user descriptions.
 * - CreateAiWorkflowInput - The input type for the createAiWorkflow function.
 * - CreateAiWorkflowOutput - The return type for the createAiWorkflow function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CreateAiWorkflowInputSchema = z.object({
  workflowDescription: z
    .string()
    .describe('A detailed description of the AI workflow to create.'),
});
export type CreateAiWorkflowInput = z.infer<typeof CreateAiWorkflowInputSchema>;

const CreateAiWorkflowOutputSchema = z.object({
  workflowDefinition: z
    .string()
    .describe('The generated workflow definition in a suitable format (e.g., JSON, YAML).'),
  explanation: z
    .string()
    .describe('A human-readable explanation of how the workflow works.'),
});
export type CreateAiWorkflowOutput = z.infer<typeof CreateAiWorkflowOutputSchema>;

export async function createAiWorkflow(input: CreateAiWorkflowInput): Promise<CreateAiWorkflowOutput> {
  return createAiWorkflowFlow(input);
}

const prompt = ai.definePrompt({
  name: 'createAiWorkflowPrompt',
  input: {schema: CreateAiWorkflowInputSchema},
  output: {schema: CreateAiWorkflowOutputSchema},
  prompt: `You are an AI workflow creation expert. Given a description of a workflow, you will generate a workflow definition and a human-readable explanation.

Workflow Description: {{{workflowDescription}}}

Respond in the following format:

Workflow Definition:
<workflow_definition>

Explanation:
<explanation>`,
});

const createAiWorkflowFlow = ai.defineFlow(
  {
    name: 'createAiWorkflowFlow',
    inputSchema: CreateAiWorkflowInputSchema,
    outputSchema: CreateAiWorkflowOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
