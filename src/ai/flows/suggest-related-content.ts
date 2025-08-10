'use server';

/**
 * @fileOverview A flow for suggesting related articles and news content based on the current article.
 *
 * - suggestRelatedContent - A function that handles the suggestion of related content.
 * - SuggestRelatedContentInput - The input type for the suggestRelatedContent function.
 * - SuggestRelatedContentOutput - The return type for the suggestRelatedContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestRelatedContentInputSchema = z.object({
  articleContent: z
    .string()
    .describe('The content of the article for which to suggest related content.'),
  articleTitle: z
    .string()
    .describe('The title of the article for which to suggest related content.'),
});
export type SuggestRelatedContentInput = z.infer<typeof SuggestRelatedContentInputSchema>;

const SuggestRelatedContentOutputSchema = z.object({
  relatedContentSuggestions: z
    .array(z.string())
    .describe('An array of suggested related content titles or descriptions.'),
});
export type SuggestRelatedContentOutput = z.infer<typeof SuggestRelatedContentOutputSchema>;

export async function suggestRelatedContent(input: SuggestRelatedContentInput): Promise<SuggestRelatedContentOutput> {
  return suggestRelatedContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestRelatedContentPrompt',
  input: {schema: SuggestRelatedContentInputSchema},
  output: {schema: SuggestRelatedContentOutputSchema},
  prompt: `You are an expert content curator for a school website. Your task is to suggest related articles and news content based on the current article being written.

Consider the title and content of the article when making your suggestions. Provide a list of related content titles or brief descriptions that would be relevant and engaging for the website users.

Article Title: {{{articleTitle}}}
Article Content: {{{articleContent}}}

Related Content Suggestions:`,
});

const suggestRelatedContentFlow = ai.defineFlow(
  {
    name: 'suggestRelatedContentFlow',
    inputSchema: SuggestRelatedContentInputSchema,
    outputSchema: SuggestRelatedContentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
