
"use client";

import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Heart, Loader2, Frown, Home } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import Link from 'next/link';

import type { Anime } from '@/lib/types';
import AnimeCard from '@/components/anime-card';
import { unlikeAnime, likeAnime } from '@/services/likes-actions';
import { listenToLikedAnime } from '@/services/likes-service';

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
  const [likedAnimeIds, setLikedAnimeIds] = useState<Set<string>>(new Set());
  const [error, setError] = useState<string | null>(null);
  
  const { toast } = useToast();

  useEffect(() => {
    setIsLoading(true);
    console.log("Setting up listener for liked anime...");
    const unsubscribe = listenToLikedAnime(
      (anime) => {
        console.log("Received updated liked anime list:", anime);
        setLikedAnime(anime);
        setLikedAnimeIds(new Set(anime.map(a => a.animeId)));
        setIsLoading(false);
        setError(null);
      },
      (err) => {
        console.error("Error listening to liked anime:", err);
        setError(err.message);
        toast({
          title: "An Error Occurred",
          description: err.message || "Failed to load your list. Please try again later.",
          variant: "destructive",
        });
        setIsLoading(false);
      }
    );
    return () => {
      console.log("Cleaning up liked anime listener.");
      unsubscribe();
    }
  }, [toast]);
  
  const handleLikeToggle = async (anime: Anime) => {
    const isLiked = likedAnimeIds.has(anime.animeId);

    const originalLikedIds = new Set(likedAnimeIds);
    const newLikedIds = new Set(likedAnimeIds);
    if (isLiked) {
      newLikedIds.delete(anime.animeId);
    } else {
      newLikedIds.add(anime.animeId);
    }
    setLikedAnimeIds(newLikedIds);

    try {
      if (isLiked) {
        await unlikeAnime(anime.animeId);
        toast({
          title: "Removed from Favorites",
        });
      } else {
        await likeAnime(anime);
        toast({
          title: "Added to Favorites",
        });
      }
    } catch (error) {
      console.error("Failed to toggle like:", error);
      toast({
        title: "An Error Occurred",
        description: "Failed to update your list. Please try again.",
        variant: "destructive",
      });
      setLikedAnimeIds(originalLikedIds);
    }
  };

  const isAnimeLiked = (animeId: string) => {
    return likedAnimeIds.has(animeId);
  }

  return (
    <main className="min-h-screen w-full flex flex-col items-center justify-start p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-6xl mx-auto pt-16">
        <div className="flex justify-between items-center mb-8">
            <h1 className="text-4xl font-bold tracking-tight">My Favorites</h1>
            <Button variant="outline" asChild>
                <Link href="/">
                    <Home className="mr-2 h-4 w-4" />
                    Back to Home
                </Link>
            </Button>
        </div>
        
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(3)].map((_, i) => <CardSkeleton key={i} />)}
          </div>
        ) : error ? (
           <Card className="text-center py-20 shadow-lg flex flex-col items-center justify-center bg-destructive/10 border-destructive">
            <Frown className="mx-auto h-16 w-16 text-destructive" />
            <h3 className="mt-4 text-2xl font-semibold text-destructive-foreground">An Error Occurred</h3>
            <p className="mt-2 text-muted-foreground">{error}</p>
            <Button asChild className="mt-6" variant="destructive">
              <Link href="/">
                Go Home
              </Link>
            </Button>
          </Card>
        ) : likedAnime.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {likedAnime.map((anime) => (
              <AnimeCard 
                key={anime.animeId} 
                anime={anime}
                isLiked={isAnimeLiked(anime.animeId)}
                onLikeToggle={() => handleLikeToggle(anime)}
              />
            ))}
          </div>
        ) : (
          <Card className="text-center py-20 shadow-lg flex flex-col items-center justify-center">
            <Frown className="mx-auto h-16 w-16 text-muted-foreground" />
            <h3 className="mt-4 text-2xl font-semibold">Your List is Empty</h3>
            <p className="mt-2 text-muted-foreground">
              You haven&apos;t liked any anime yet. Go back home to find some recommendations!
            </p>
            <Button asChild className="mt-6">
              <Link href="/">
                Find Anime
              </Link>
            </Button>
          </Card>
        )}
      </div>
    </main>
  );
}
