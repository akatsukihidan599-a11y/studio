"use client";

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { filterAnimeRecommendations } from '@/ai/flows/filter-anime-recommendations';
import { animeList as allAnime } from '@/lib/anime-data';
import type { Anime } from '@/lib/types';
import AnimeCard from '@/components/anime-card';
import { useToast } from "@/hooks/use-toast";
import { Frown, Loader2, Search } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

const genres = ["Action", "Romance", "Comedy", "Slice of Life", "Horror", "Drama", "Fantasy", "Sci-Fi", "Thriller"];
const ageRatings = ["10-14", "15-18", "18+"];

const CardSkeleton = () => (
  <div className="w-full">
    <Skeleton className="aspect-[2/3] w-full rounded-t-lg" />
    <div className="p-4 space-y-3 bg-card rounded-b-lg">
      <Skeleton className="h-6 w-3/4" />
      <div className="flex justify-between">
        <Skeleton className="h-5 w-1/3" />
        <Skeleton className="h-5 w-1/4" />
      </div>
      <Skeleton className="h-5 w-1/2" />
      <Skeleton className="h-12 w-full" />
    </div>
  </div>
);

export default function Home() {
  const [genre, setGenre] = useState("");
  const [ageRating, setAgeRating] = useState("");
  const [recommendations, setRecommendations] = useState<Anime[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const { toast } = useToast();

  const handleGetRecommendations = async () => {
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
    try {
      const result = await filterAnimeRecommendations({
        genre,
        ageRating,
        animeList: allAnime,
      });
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
  };
  
  const handleBackToSearch = () => {
    setShowResults(false);
    setRecommendations([]);
    setGenre("");
    setAgeRating("");
  };

  return (
    <main className="container mx-auto px-4 py-8 md:py-16">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-headline font-bold tracking-tight">Anime Suggester</h1>
          <p className="text-muted-foreground mt-2 text-lg">Find your next favorite show with AI</p>
        </header>

        {!showResults ? (
          <Card className="max-w-2xl mx-auto shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl font-headline text-center">Find Your Perfect Anime</CardTitle>
              <CardDescription className="text-center">
                Select a genre and age rating to get started.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="genre-select" className="text-sm font-medium mb-2 block">Genre</label>
                  <Select value={genre} onValueChange={setGenre}>
                    <SelectTrigger id="genre-select" aria-label="Select genre">
                      <SelectValue placeholder="Select a genre" />
                    </SelectTrigger>
                    <SelectContent>
                      {genres.map(g => <SelectItem key={g} value={g}>{g}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label htmlFor="age-select" className="text-sm font-medium mb-2 block">Age Rating</label>
                  <Select value={ageRating} onValueChange={setAgeRating}>
                    <SelectTrigger id="age-select" aria-label="Select age rating">
                      <SelectValue placeholder="Select an age group" />
                    </SelectTrigger>
                    <SelectContent>
                      {ageRatings.map(ar => <SelectItem key={ar} value={ar}>{ar}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <Button onClick={handleGetRecommendations} disabled={isLoading} size="lg" className="w-full mt-4">
                {isLoading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Search className="mr-2 h-4 w-4" />
                )}
                Get Recommendations
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div>
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-headline font-bold">Recommendations</h2>
              <Button variant="outline" onClick={handleBackToSearch}>Back to Search</Button>
            </div>

            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {[...Array(8)].map((_, i) => <CardSkeleton key={i} />)}
              </div>
            ) : recommendations.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {recommendations.map((anime) => <AnimeCard key={anime.title} anime={anime} />)}
              </div>
            ) : (
              <div className="text-center py-20 bg-card rounded-lg">
                <Frown className="mx-auto h-16 w-16 text-muted-foreground" />
                <h3 className="mt-4 text-xl font-semibold">No Recommendations Found</h3>
                <p className="mt-2 text-muted-foreground">Sorry, we couldn't find any anime matching your criteria.</p>
                <Button onClick={handleBackToSearch} className="mt-6">Try Again</Button>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
