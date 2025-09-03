
"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Frown, Heart, Loader2 } from "lucide-react";
import Link from "next/link";
import { listenToLikedAnime } from "@/services/likes-service";
import { unlikeAnime } from "@/services/likes-actions";
import type { Anime } from "@/lib/types";
import AnimeCard from "@/components/anime-card";
import { useToast } from "@/hooks/use-toast";

export default function MyListPage() {
  const [likedAnime, setLikedAnime] = useState<Anime[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    const unsubscribe = listenToLikedAnime(
      (anime) => {
        setLikedAnime(anime);
        setIsLoading(false);
        setError(null);
      },
      (err) => {
        console.error("Error listening to liked anime:", err);
        setError("Failed to load your list. Please try again later. " + err.message);
        setIsLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  const handleUnlike = async (anime: Anime) => {
    const originalList = likedAnime;
    // Optimistic update
    setLikedAnime((prev) => prev.filter((a) => a.animeId !== anime.animeId));

    try {
      await unlikeAnime(anime.animeId);
      toast({
        title: "Removed from My List",
        description: `${anime.title} has been removed from your list.`,
      });
    } catch (err) {
      console.error("Failed to unlike anime:", err);
      toast({
        title: "Error",
        description: `Failed to remove ${anime.title} from your list.`,
        variant: "destructive",
      });
      // Revert optimistic update if there was an error
      setLikedAnime(originalList);
    }
  };

  const isAnimeLiked = (animeId: string) => {
    return likedAnime.some(a => a.animeId === animeId);
  }

  return (
    <main className="min-h-screen w-full flex flex-col items-center justify-start p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-6xl mx-auto pt-16">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-4xl font-bold tracking-tight">My List</h2>
        </div>

        {isLoading ? (
          <div className="flex justify-center items-center h-64">
            <Loader2 className="h-16 w-16 animate-spin text-primary" />
          </div>
        ) : error ? (
          <Card className="text-center py-20 shadow-lg">
            <Frown className="mx-auto h-16 w-16 text-muted-foreground" />
            <h3 className="mt-4 text-2xl font-semibold text-destructive">
              An Error Occurred
            </h3>
            <p className="mt-2 text-muted-foreground">{error}</p>
            <Button asChild className="mt-6">
              <Link href="/">Back to Home</Link>
            </Button>
          </Card>
        ) : likedAnime.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {likedAnime.map((anime) => (
              <AnimeCard
                key={anime.id}
                anime={anime}
                isLiked={isAnimeLiked(anime.animeId)}
                onLikeToggle={() => handleUnlike(anime)}
              />
            ))}
          </div>
        ) : (
          <Card className="text-center py-20 shadow-lg">
            <Heart className="mx-auto h-16 w-16 text-muted-foreground" />
            <h3 className="mt-4 text-2xl font-semibold">Your List is Empty</h3>
            <p className="mt-2 text-muted-foreground">
              You haven't liked any anime yet. Go back to the homepage to find
              recommendations.
            </p>
            <Button asChild className="mt-6">
              <Link href="/">Back to Home</Link>
            </Button>
          </Card>
        )}
      </div>
    </main>
  );
}
