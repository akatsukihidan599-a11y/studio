
"use client";

import { useState, useEffect } from 'react';
import type { Anime } from '@/lib/types';
import AnimeCard from '@/components/anime-card';
import { useToast } from "@/hooks/use-toast";
import { Frown, Loader2 } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { removeLikedAnime } from '@/services/likes-actions';
import { listenToLikedAnime } from '@/services/likes-service';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const CardSkeleton = () => (
  <Card className="w-full overflow-hidden">
    <div className="p-6 space-y-4">
      <Skeleton className="h-6 w-3/4" />
      <div className="flex justify-between">
        <Skeleton className="h-5 w-1/3" />
        <Skeleton className="h-5 w-1/4" />
      </div>
      <Skeleton className="h-5 w-1/2" />
      <Skeleton className="h-20 w-full" />
      <Skeleton className="h-10 w-full" />
    </div>
  </Card>
);

export default function MyListPage() {
  const [likedAnime, setLikedAnime] = useState<Anime[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [processingLike, setProcessingLike] = useState<Set<string>>(new Set());
  const { toast } = useToast();

  useEffect(() => {
    setIsLoading(true);
    const unsubscribe = listenToLikedAnime(
      (animes) => {
        setLikedAnime(animes);
        setIsLoading(false);
        setError(null);
      },
      (err) => {
        setError(err.message);
        setIsLoading(false);
        toast({
          title: "An Error Occurred",
          description: "Failed to load your list. Please try again later.",
          variant: "destructive",
        });
      }
    );

    return () => unsubscribe();
  }, [toast]);

  const handleRemove = async (anime: Anime, isLiked: boolean) => {
    if (!anime.id || !isLiked) return;
    
    setProcessingLike(prev => new Set(prev).add(anime.animeId));

    // Optimistic UI update
    const originalList = [...likedAnime];
    setLikedAnime(prevList => prevList.filter(item => item.id !== anime.id));

    try {
      await removeLikedAnime(anime.id);
      toast({ title: "Removed from My List", description: `${anime.title} has been removed from your list.` });
    } catch (err) {
      console.error("Failed to remove anime:", err);
      toast({
        title: "Something went wrong",
        description: `Could not remove ${anime.title}. Please try again.`,
        variant: "destructive",
      });
      // Revert UI change
      setLikedAnime(originalList);
    } finally {
       setProcessingLike(prev => {
        const newSet = new Set(prev);
        newSet.delete(anime.animeId);
        return newSet;
      });
    }
  };

  return (
    <main className="min-h-screen w-full flex flex-col items-center justify-start p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-6xl mx-auto pt-16">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold tracking-tight">My List</h1>
          <Button asChild variant="outline">
            <Link href="/">Back to Search</Link>
          </Button>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(3)].map((_, i) => <CardSkeleton key={i} />)}
          </div>
        ) : error ? (
            <Card className="text-center py-20 shadow-lg">
                <Frown className="mx-auto h-16 w-16 text-muted-foreground" />
                <h3 className="mt-4 text-2xl font-semibold">Error Loading Your List</h3>
                <p className="mt-2 text-muted-foreground">{error}</p>
                <p className="mt-2 text-sm text-muted-foreground">Please check the console for more details if the issue persists.</p>
            </Card>
        ) : likedAnime.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {likedAnime.map((anime) => (
              <AnimeCard
                key={anime.id}
                anime={anime}
                isLiked={true}
                onLikeToggle={handleRemove}
                isProcessing={processingLike.has(anime.animeId)}
              />
            ))}
          </div>
        ) : (
          <Card className="text-center py-20 shadow-lg">
            <Frown className="mx-auto h-16 w-16 text-muted-foreground" />
            <h3 className="mt-4 text-2xl font-semibold">Your List is Empty</h3>
            <p className="mt-2 text-muted-foreground">
              Like an anime from the recommendations to add it here.
            </p>
          </Card>
        )}
      </div>
    </main>
  );
}
