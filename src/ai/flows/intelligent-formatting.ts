'use server';

/**
 * @fileOverview Implements intelligent formatting of messages based on sentiment analysis.
 *
 * - intelligentFormat - A function that formats the input message based on sentiment.
 * - IntelligentFormatInput - The input type for the intelligentFormat function.
 * - IntelligentFormatOutput - The return type for the intelligentFormat function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IntelligentFormatInputSchema = z.object({
  message: z.string().describe('The message to be formatted.'),
});
export type IntelligentFormatInput = z.infer<typeof IntelligentFormatInputSchema>;

const IntelligentFormatOutputSchema = z.object({
  formattedMessage: z
    .string()
    .describe('The message with intelligent formatting applied.'),
});
export type IntelligentFormatOutput = z.infer<typeof IntelligentFormatOutputSchema>;

export async function intelligentFormat(input: IntelligentFormatInput): Promise<IntelligentFormatOutput> {
  return intelligentFormatFlow(input);
}

const prompt = ai.definePrompt({
  name: 'intelligentFormatPrompt',
  input: {schema: IntelligentFormatInputSchema},
  output: {schema: IntelligentFormatOutputSchema},
  prompt: `You are an AI that intelligently formats messages based on sentiment.

Analyze the sentiment of the following message and apply formatting (e.g., bolding, italics, color-coding) to visually highlight important or emphasized points, improving overall clarity.

Message: {{{message}}}

Return the formatted message.

For example, if the message is:
"This is incredibly important, we need to act fast! Also, remember to check the small details."

the output should be something like:
"**This is incredibly important**, we need to act _fast_! Also, remember to check the small details."

Output:
`,
});

const intelligentFormatFlow = ai.defineFlow(
  {
    name: 'intelligentFormatFlow',
    inputSchema: IntelligentFormatInputSchema,
    outputSchema: IntelligentFormatOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
