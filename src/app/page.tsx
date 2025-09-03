
"use client";

import { useState, useEffect, useCallback, useRef } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { getAnimeRecommendations } from '@/services/anime-service';
import { getLikedAnime, addLikedAnime, removeLikedAnime } from '@/services/likes-actions';
import type { Anime } from '@/lib/types';
import AnimeCard from '@/components/anime-card';
import { useToast } from "@/hooks/use-toast";
import { Frown, Loader2, Search } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

const genres = ["Action", "Romance", "Comedy", "Slice of Life", "Horror", "Fantasy", "Sci-Fi", "Thriller"];
const ageRatings = ["10-14", "15-18", "18+"];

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

export default function Home() {
  const [genre, setGenre] = useState("");
  const [ageRating, setAgeRating] = useState("");
  const [recommendations, setRecommendations] = useState<Anime[]>([]);
  const [likedAnime, setLikedAnime] = useState<Map<string, Anime>>(new Map());
  const [isLoading, setIsLoading] = useState(false);
  const [isLiking, setIsLiking] = useState<Set<string>>(new Set());
  const [showResults, setShowResults] = useState(false);
  const { toast } = useToast();
  
  const likeDebounceTimeout = useRef<NodeJS.Timeout | null>(null);

  const fetchLikedAnime = useCallback(async () => {
    try {
      const liked = await getLikedAnime();
      const likedMap = new Map<string, Anime>();
      liked.forEach(anime => {
        if(anime.title) {
          likedMap.set(anime.title, anime);
        }
      });
      setLikedAnime(likedMap);
    } catch (error) {
      console.error("Failed to fetch liked anime:", error);
      toast({
        title: "Could not fetch your list",
        description: "There was a problem fetching your liked anime. Please refresh the page.",
        variant: "destructive"
      });
    }
  }, [toast]);

  useEffect(() => {
    fetchLikedAnime();
  }, [fetchLikedAnime]);

  const handleGetRecommendations = () => {
    if (!genre || !ageRating) {
      toast({
        title: "Selection Incomplete",
        description: "Please select both a genre and an age rating.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    setShowResults(true);
    // Simulate a short delay to show loading state
    setTimeout(() => {
        try {
            const result = getAnimeRecommendations(genre, ageRating);
            setRecommendations(result);
        } catch (error) {
            console.error("Error fetching recommendations:", error);
            toast({
                title: "An Error Occurred",
                description: "Failed to get recommendations. Please try again.",
                variant: "destructive",
            });
            setShowResults(false);
        } finally {
            setIsLoading(false);
        }
    }, 500);
  };
  
  const handleBackToSearch = () => {
    setShowResults(false);
    setRecommendations([]);
    setGenre("");
    setAgeRating("");
  };

  const isLiked = (animeTitle: string) => {
    return likedAnime.has(animeTitle);
  }

  const handleLikeToggle = (anime: Anime) => {
    if (isLiking.has(anime.title)) return;

    const originalLikedAnime = new Map(likedAnime);
    const alreadyLiked = originalLikedAnime.get(anime.title);

    // Optimistic UI update
    const newLikedMap = new Map(originalLikedAnime);
    if (alreadyLiked) {
      newLikedMap.delete(anime.title);
    } else {
      // Use a temporary ID for the optimistic state
      newLikedMap.set(anime.title, { ...anime, id: 'temp-id' });
    }
    setLikedAnime(newLikedMap);
    setIsLiking(prev => new Set(prev).add(anime.title));

    // Debounce the database call
    if (likeDebounceTimeout.current) {
        clearTimeout(likeDebounceTimeout.current);
    }

    likeDebounceTimeout.current = setTimeout(async () => {
      try {
        if (alreadyLiked && alreadyLiked.id) {
          await removeLikedAnime(alreadyLiked.id);
          toast({ title: "Removed from My List", description: `${anime.title} has been removed from your list.` });
        } else {
          const newId = await addLikedAnime(anime);
          // After successful add, update the map with the real ID
          // This ensures subsequent 'unlike' actions have the correct doc ID
          setLikedAnime(prev => {
              const finalMap = new Map(prev);
              const newLikedAnime = { ...anime, id: newId };
              finalMap.set(anime.title, newLikedAnime);
              return finalMap;
          });
          toast({ title: "Added to My List", description: `${anime.title} has been added to your list.` });
        }
      } catch (error) {
        console.error("Error toggling like:", error);
        // Revert UI on error
        setLikedAnime(originalLikedAnime);
        toast({
            title: "An Error Occurred",
            description: "Failed to update your list. Please try again.",
            variant: "destructive",
        });
      } finally {
        setIsLiking(prev => {
            const newSet = new Set(prev);
            newSet.delete(anime.title);
            return newSet;
        });
      }
    }, 300); // 300ms debounce delay
  };

  return (
    <main className="min-h-screen w-full flex flex-col items-center justify-start p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-6xl mx-auto pt-16">
        {!showResults ? (
          <div className="flex flex-col items-center text-center space-y-12">
            <div className="flex flex-col items-center text-center max-w-4xl">
                <h1 className="text-6xl font-bold text-foreground z-10 text-center mb-6">AniRecs</h1>
                <h2 className="text-3xl font-bold mb-4">Welcome to AniRecs!</h2>
                <p className="text-muted-foreground text-lg">
                  Discover your next favorite anime! Our recommendation system helps you find anime series and movies tailored to your preferred genre and age group. Simply select your favorite genre and age range to get personalized anime recommendations with ratings and descriptions.
                </p>
            </div>

            <Card className="w-full max-w-3xl shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl font-semibold">Find Your Perfect Anime</CardTitle>
                <CardDescription>
                  Select a genre and age rating to get started.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Select value={genre} onValueChange={setGenre}>
                      <SelectTrigger aria-label="Select genre" className="h-12 text-base">
                        <SelectValue placeholder="Select a genre" />
                      </SelectTrigger>
                      <SelectContent>
                        {genres.map(g => <SelectItem key={g} value={g}>{g}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Select value={ageRating} onValueChange={setAgeRating}>
                      <SelectTrigger aria-label="Select age rating" className="h-12 text-base">
                        <SelectValue placeholder="Select an age group" />
                      </SelectTrigger>
                      <SelectContent>
                        {ageRatings.map(ar => <SelectItem key={ar} value={ar}>{ar}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <Button onClick={handleGetRecommendations} disabled={isLoading} size="lg" className="w-full h-12 text-lg font-bold">
                  {isLoading ? (
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  ) : (
                    <Search className="mr-2 h-5 w-5" />
                  )}
                  Get Recommendations
                </Button>
              </CardContent>
            </Card>
          </div>
        ) : (
          <div>
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-4xl font-bold tracking-tight">Your Recommendations</h2>
              <Button variant="outline" onClick={handleBackToSearch}>
                Back to Search
              </Button>
            </div>

            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(3)].map((_, i) => <CardSkeleton key={i} />)}
              </div>
            ) : recommendations.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {recommendations.map((anime) => (
                  <AnimeCard 
                    key={anime.malURL || anime.title} 
                    anime={anime} 
                    isLiked={isLiked(anime.title)}
                    onLikeToggle={() => handleLikeToggle(anime)}
                  />
                ))}
              </div>
            ) : (
              <Card className="text-center py-20 shadow-lg">
                <Frown className="mx-auto h-16 w-16 text-muted-foreground" />
                <h3 className="mt-4 text-2xl font-semibold">No Recommendations Found</h3>
                <p className="mt-2 text-muted-foreground">Sorry, we couldn't find any anime matching your criteria.</p>
                <Button onClick={handleBackToSearch} className="mt-6">Try Again</Button>
              </Card>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
