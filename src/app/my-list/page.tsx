
"use client";

import { useState, useEffect, useMemo } from 'react';
import { listenToLikedAnime } from '@/services/likes-service';
import { removeLikedAnime } from '@/services/likes-actions';
import type { Anime } from '@/lib/types';
import AnimeCard from '@/components/anime-card';
import { Frown } from "lucide-react";
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { Card } from '@/components/ui/card';

const CardSkeleton = () => (
    <Card className="w-full overflow-hidden">
        <div className="relative h-48 w-full">
            <Skeleton className="h-full w-full" />
        </div>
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
  const { toast } = useToast();

  useEffect(() => {
    setIsLoading(true);
    const unsubscribe = listenToLikedAnime(
      (animes) => {
        setLikedAnime(animes);
        setIsLoading(false);
      },
      (error) => {
        console.error("Error fetching liked anime:", error);
        toast({
          title: "An Error Occurred",
          description: "Failed to load your list. Please try again.",
          variant: "destructive",
        });
        setIsLoading(false);
      }
    );

    // Cleanup subscription on component unmount
    return () => unsubscribe();
  }, [toast]);

  const handleRemove = async (animeToRemove: Anime) => {
    if (!animeToRemove.id) return;
    
    const originalList = [...likedAnime];
    
    // Optimistically update the UI
    setLikedAnime(prevList => prevList.filter(anime => anime.id !== animeToRemove.id));

    try {
      await removeLikedAnime(animeToRemove.id);
      toast({ title: "Removed from My List", description: `${animeToRemove.title} has been removed.` });
    } catch (error) {
      console.error("Error removing anime:", error);
      // Revert the UI if the operation fails
      setLikedAnime(originalList);
      toast({
        title: "An Error Occurred",
        description: `Failed to remove ${animeToRemove.title}. Please try again.`,
        variant: "destructive",
      });
    }
  };
  
  const memoizedAnimeList = useMemo(() => likedAnime.map((anime) => (
    <AnimeCard
      key={anime.id}
      anime={anime}
      onRemove={() => handleRemove(anime)}
    />
  )), [likedAnime]);

  return (
    <main className="min-h-screen w-full flex flex-col items-center justify-start p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-6xl mx-auto pt-16">
        <h1 className="text-4xl font-bold tracking-tight mb-8">My List</h1>
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(3)].map((_, i) => <CardSkeleton key={i} />)}
          </div>
        ) : likedAnime.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {memoizedAnimeList}
          </div>
        ) : (
          <div className="text-center py-20">
            <Frown className="mx-auto h-16 w-16 text-muted-foreground" />
            <h2 className="mt-4 text-2xl font-semibold">Your List is Empty</h2>
            <p className="mt-2 text-muted-foreground">
              You haven't added any anime to your list yet. Start discovering!
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
