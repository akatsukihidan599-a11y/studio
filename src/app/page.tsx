"use client";

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { getAnimeRecommendations } from '@/services/anime-service';
import type { Anime } from '@/lib/types';
import AnimeCard from '@/components/anime-card';
import { useToast } from "@/hooks/use-toast";
import { Frown, Loader2, Search, ArrowLeft, Film } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

const genres = ["Action", "Romance", "Comedy", "Slice of Life", "Horror", "Fantasy", "Sci-Fi", "Thriller"];
const ageRatings = ["10-14", "15-18", "18+"];

const CardSkeleton = () => (
  <Card className="w-full overflow-hidden bg-white/5 backdrop-blur-lg border-white/10">
    <div className="p-6 space-y-4">
      <Skeleton className="h-6 w-3/4 bg-white/20" />
      <div className="flex justify-between">
        <Skeleton className="h-5 w-1/3 bg-white/20" />
        <Skeleton className="h-5 w-1/4 bg-white/20" />
      </div>
      <Skeleton className="h-5 w-1/2 bg-white/20" />
      <Skeleton className="h-20 w-full bg-white/20" />
      <Skeleton className="h-10 w-full bg-white/20" />
    </div>
  </Card>
);

const GlassmorphicCard = ({ children, className }: { children: React.ReactNode, className?: string }) => (
  <Card className={`bg-white/5 backdrop-blur-lg border border-white/10 shadow-2xl shadow-black/20 ${className}`}>
    {children}
  </Card>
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
      const result = await getAnimeRecommendations(genre, ageRating);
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
    <main className="min-h-screen w-full flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-6xl mx-auto">
        {!showResults ? (
          <div className="flex flex-col items-center text-center">
            <div className="mb-12">
               <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-full mb-6 border border-primary/20">
                  <Film className="w-10 h-10 text-primary" />
              </div>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-primary via-purple-400 to-pink-500">AniRecs</h1>
              <p className="text-muted-foreground mt-4 text-lg md:text-xl max-w-2xl">
                Your AI-powered guide to the world of anime. Discover shows perfectly tailored to your taste.
              </p>
            </div>

            <GlassmorphicCard className="w-full max-w-2xl">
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
            </GlassmorphicCard>
          </div>
        ) : (
          <div>
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-4xl font-bold tracking-tight">Your Recommendations</h2>
              <Button variant="outline" onClick={handleBackToSearch}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Search
              </Button>
            </div>

            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(3)].map((_, i) => <CardSkeleton key={i} />)}
              </div>
            ) : recommendations.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {recommendations.map((anime) => <AnimeCard key={anime.malURL || anime.title} anime={anime} />)}
              </div>
            ) : (
              <GlassmorphicCard className="text-center py-20">
                <Frown className="mx-auto h-16 w-16 text-muted-foreground" />
                <h3 className="mt-4 text-2xl font-semibold">No Recommendations Found</h3>
                <p className="mt-2 text-muted-foreground">Sorry, we couldn't find any anime matching your criteria.</p>
                <Button onClick={handleBackToSearch} className="mt-6">Try Again</Button>
              </GlassmorphicCard>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
