"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { answerHarryPotterQuestions } from '@/ai/flows/answer-hp-questions';
import { Loader2 } from 'lucide-react';
import { Skeleton } from './ui/skeleton';

const formSchema = z.object({
  question: z.string().min(10, {
    message: "Your question must be at least 10 characters.",
  }).max(200, {
    message: "Your question must be at most 200 characters.",
  }),
});

export function QAComponent() {
  const [answer, setAnswer] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      question: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setAnswer(null);
    try {
      const result = await answerHarryPotterQuestions(values);
      setAnswer(result.answer);
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Oh no! Something went wrong.",
        description: "The Oracle is unavailable at the moment. Please try again later.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card className="w-full shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline text-center">Pose your question</CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="question"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="sr-only">Question</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., What are the properties of a Bezoar?"
                      className="resize-none"
                      rows={4}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isLoading} className="w-full themed-button">
              {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : 'Consult the Oracle'}
            </Button>
          </form>
        </Form>
        
        {isLoading && (
            <div className="mt-8 space-y-4">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
            </div>
        )}

        {answer && (
          <div className="mt-8 p-4 bg-secondary/50 rounded-lg border">
            <h3 className="font-headline font-bold mb-2">The Oracle's Answer:</h3>
            <p className="font-body whitespace-pre-wrap">{answer}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
