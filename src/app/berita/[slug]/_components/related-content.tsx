'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { getRelatedContent } from '../actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles, Loader2, Lightbulb } from 'lucide-react';

interface RelatedContentProps {
  articleTitle: string;
  articleContent: string;
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Mencari...
        </>
      ) : (
        <>
          <Sparkles className="mr-2 h-4 w-4" />
          Dapatkan Rekomendasi Konten
        </>
      )}
    </Button>
  );
}

export default function RelatedContent({ articleTitle, articleContent }: RelatedContentProps) {
  const initialState = { suggestions: [], error: null };
  const [state, formAction] = useFormState(getRelatedContent, initialState);

  return (
    <Card className="bg-secondary border-primary/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="text-accent" />
          Rekomendasi Konten AI
        </CardTitle>
        <CardDescription>
          Gunakan AI untuk menemukan ide artikel atau berita terkait.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form action={formAction}>
          <input type="hidden" name="articleTitle" value={articleTitle} />
          <input type="hidden" name="articleContent" value={articleContent} />
          <SubmitButton />
        </form>

        {state.error && <p className="mt-4 text-sm text-destructive">{state.error}</p>}

        {state.suggestions.length > 0 && (
          <div className="mt-6">
            <h4 className="font-semibold mb-3">Ide untuk Anda:</h4>
            <ul className="space-y-2">
              {state.suggestions.map((suggestion, index) => (
                <li key={index} className="flex items-start gap-3 p-3 rounded-md bg-background">
                  <Lightbulb className="h-5 w-5 mt-1 text-primary flex-shrink-0" />
                  <span className="text-sm">{suggestion}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
