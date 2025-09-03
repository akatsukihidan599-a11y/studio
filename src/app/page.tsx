
"use client";

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getAnimeRecommendations } from '@/services/anime-service';
import type { Anime } from '@/lib/types';
import AnimeCard from '@/components/anime-card';
import { useToast } from "@/hooks/use-toast";
import { Frown, Loader2, ArrowRight, Swords, Heart, Laugh, Coffee, Ghost, Sparkles, Rocket, Film } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';

const genres = [
  { name: "Action", icon: <Swords className="w-8 h-8" /> },
  { name: "Romance", icon: <Heart className="w-8 h-8" /> },
  { name: "Comedy", icon: <Laugh className="w-8 h-8" /> },
  { name: "Slice of Life", icon: <Coffee className="w-8 h-8" /> },
  { name: "Horror", icon: <Ghost className="w-8 h-8" /> },
  { name: "Fantasy", icon: <Sparkles className="w-8 h-8" /> },
  { name: "Sci-Fi", icon: <Rocket className="w-8 h-8" /> },
  { name: "Thriller", icon: <Film className="w-8 h-8" /> },
];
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
    <main className="min-h-screen w-full flex flex-col items-center justify-start p-4 sm:p-6 lg:p-8 selection:bg-primary/20">
      <div className="w-full max-w-7xl mx-auto pt-16">
        {!showResults ? (
          <div className="flex flex-col items-center text-center space-y-16">
            <div className="flex flex-col items-center text-center max-w-4xl space-y-4 z-10">
                <h1 className="text-5xl md:text-7xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-primary via-purple-500 to-pink-500 animate-gradient-x">AniRecs</h1>
                <p className="text-lg md:text-xl text-muted-foreground max-w-2xl">
                  Tired of endless scrolling? Discover your next favorite anime with personalized recommendations tailored just for you.
                </p>
            </div>

            <div className="w-full max-w-5xl space-y-12">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold mb-6">1. Select a Genre</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                  {genres.map(genre => (
                    <Card 
                      key={genre.name}
                      onClick={() => setSelectedGenre(genre.name)}
                      className={cn(
                        "p-4 flex flex-col items-center justify-center gap-3 rounded-xl cursor-pointer transition-all duration-300 ease-in-out hover:shadow-lg hover:-translate-y-1 hover:border-primary/50",
                        selectedGenre === genre.name ? "bg-primary/10 border-primary shadow-lg ring-2 ring-primary" : "bg-card/50"
                      )}
                    >
                      <div className={cn("transition-colors", selectedGenre === genre.name ? "text-primary" : "text-foreground/80")}>
                        {genre.icon}
                      </div>
                      <span className="font-semibold text-base md:text-lg">{genre.name}</span>
                    </Card>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-2xl md:text-3xl font-bold mb-6">2. Select an Age Group</h2>
                <div className="grid grid-cols-3 gap-4 md:gap-6">
                   {ageRatings.map(age => (
                    <Card
                      key={age}
                      onClick={() => setSelectedAgeRating(age)}
                      className={cn(
                        "p-4 flex items-center justify-center rounded-xl cursor-pointer transition-all duration-300 ease-in-out hover:shadow-lg hover:-translate-y-1 hover:border-primary/50",
                        selectedAgeRating === age ? "bg-primary/10 border-primary shadow-lg ring-2 ring-primary" : "bg-card/50"
                      )}
                    >
                      <span className="font-bold text-lg md:text-xl tracking-wider">{age}</span>
                    </Card>
                  ))}
                </div>
              </div>

              <div className="pt-4">
                 <Button 
                   onClick={handleGetRecommendations} 
                   disabled={isLoading} 
                   size="lg" 
                   className="w-full max-w-md mx-auto h-16 text-xl font-bold rounded-full transition-all duration-300 ease-in-out bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white shadow-lg hover:shadow-xl transform hover:scale-105 disabled:opacity-50 animate-pulse-slow"
                 >
                   {isLoading ? (
                     <Loader2 className="mr-2 h-6 w-6 animate-spin" />
                   ) : (
                     <>
                       Get Recommendations
                       <ArrowRight className="ml-2 h-6 w-6" />
                     </>
                   )}
                 </Button>
              </div>
            </div>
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
