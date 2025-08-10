'use server';

import { suggestRelatedContent } from '@/ai/flows/suggest-related-content';

interface FormState {
  suggestions: string[];
  error: string | null;
}

export async function getRelatedContent(
  _prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const articleTitle = formData.get('articleTitle') as string;
  const articleContent = formData.get('articleContent') as string;

  if (!articleTitle || !articleContent) {
    return { suggestions: [], error: 'Article title and content are required.' };
  }

  try {
    const result = await suggestRelatedContent({ articleTitle, articleContent });
    return {
      suggestions: result.relatedContentSuggestions,
      error: null,
    };
  } catch (e) {
    console.error(e);
    const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
    return { suggestions: [], error: `Failed to get suggestions: ${errorMessage}` };
  }
}
