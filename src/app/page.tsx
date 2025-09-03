
"use client";

import { useState } from 'react';
import Image from 'next/image';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { getAnimeRecommendations } from '@/services/anime-service';
import type { Anime } from '@/lib/types';
import AnimeCard from '@/components/anime-card';
import { useToast } from "@/hooks/use-toast";
import { Frown, Loader2 } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

const genres = ["Action", "Romance", "Comedy", "Slice of Life", "Horror", "Fantasy", "Sci-Fi", "Thriller"];
const ageRatings = ["10-14", "15-18", "18+"];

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

export default function Home() {
  const [selectedGenre, setSelectedGenre] = useState("");
  const [selectedAgeRating, setSelectedAgeRating] = useState("");
  const [recommendations, setRecommendations] = useState<Anime[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showResults, setShowResults] = useState(false);
  
  const { toast } = useToast();

  const handleGetRecommendations = () => {
    if (!selectedGenre || !selectedAgeRating) {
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
        const result = getAnimeRecommendations(selectedGenre, selectedAgeRating);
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
    setSelectedGenre("");
    setSelectedAgeRating("");
  };

  return (
    <main className="min-h-screen w-full flex flex-col items-center justify-start p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-6xl mx-auto pt-16">
        {!showResults ? (
          <div className="flex flex-col items-center text-center space-y-12">
            
            <div className="w-full">
              <Image 
                src="https://images.unsplash.com/photo-1613376023733-0a73315d9b06?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxhbmltZXxlbnwwfHx8fDE3NTY5MDU0MzV8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Anime banner"
                width={1200}
                height={400}
                className="rounded-lg shadow-lg object-cover w-full h-auto"
                data-ai-hint="anime banner"
              />
            </div>

            <div className="flex flex-col items-center text-center max-w-2xl space-y-4">
                <h1 className="text-5xl md:text-6xl font-bold tracking-tighter">Welcome to AniRecs</h1>
                <p className="text-lg text-muted-foreground">
                    Discover your next favorite anime! Our recommendation system helps you find anime series and movies tailored to your preferred genre and age group. Simply select your favorite genre and age range to get personalized anime recommendations with ratings and descriptions.
                </p>
            </div>

            <Card className="w-full max-w-md p-8 shadow-lg">
              <CardContent className="p-0">
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium leading-none">Genre</label>
                    <Select onValueChange={setSelectedGenre} value={selectedGenre}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a genre" />
                      </SelectTrigger>
                      <SelectContent>
                        {genres.map(genre => <SelectItem key={genre} value={genre}>{genre}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium leading-none">Age Rating</label>
                    <Select onValueChange={setSelectedAgeRating} value={selectedAgeRating}>
                       <SelectTrigger>
                        <SelectValue placeholder="Select an age rating" />
                      </SelectTrigger>
                      <SelectContent>
                        {ageRatings.map(age => <SelectItem key={age} value={age}>{age}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  <Button onClick={handleGetRecommendations} disabled={isLoading} className="w-full">
                    {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Get Recommendations
                  </Button>
                </div>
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
                    key={anime.animeId} 
                    anime={anime}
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
