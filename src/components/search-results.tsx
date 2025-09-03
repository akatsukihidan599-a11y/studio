
"use client";

import { useState, useEffect, memo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription 
} from "@/components/ui/dialog";
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import StarRating from './star-rating';
import { ArrowUpRight, Clapperboard, Frown, Tv, Calendar, Star } from 'lucide-react';
import { searchAnime } from '@/services/jikan-service';
import type { JikanAnime } from '@/lib/types';
import { useToast } from "@/hooks/use-toast";

interface SearchResultsProps {
  query: string;
  onClose: () => void;
}

const ResultSkeleton = () => (
  <div className="flex gap-4 py-4">
    <Skeleton className="h-32 w-24 rounded-md" />
    <div className="flex-1 space-y-2">
      <Skeleton className="h-6 w-3/4" />
      <Skeleton className="h-4 w-1/4" />
      <Skeleton className="h-16 w-full" />
    </div>
  </div>
);

const SearchResults = ({ query, onClose }: SearchResultsProps) => {
  const [results, setResults] = useState<JikanAnime[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isOpen, setIsOpen] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const fetchResults = async () => {
      if (!query) return;
      setIsLoading(true);
      try {
        const data = await searchAnime(query);
        setResults(data);
      } catch (error) {
        console.error("Failed to search anime:", error);
        toast({
            title: "Search Error",
            description: "Could not fetch results from the API. Please try again later.",
            variant: "destructive",
        });
        handleClose();
      } finally {
        setIsLoading(false);
      }
    };
    fetchResults();
  }, [query, toast]);

  const handleClose = () => {
    setIsOpen(false);
    // Delay closing to allow for animation
    setTimeout(onClose, 300);
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-3xl h-[80vh] flex flex-col p-0">
        <DialogHeader className="p-6 pb-4">
          <DialogTitle className="text-2xl">Search Results for &quot;{query}&quot;</DialogTitle>
          <DialogDescription>
            Showing results from the MyAnimeList database.
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="flex-grow px-6">
          {isLoading ? (
            <div className="space-y-4">
              {[...Array(3)].map((_, i) => <ResultSkeleton key={i} />)}
            </div>
          ) : results.length > 0 ? (
            <div className="divide-y divide-border">
              {results.map((anime) => (
                <div key={anime.mal_id} className="flex flex-col sm:flex-row gap-6 py-6">
                    <div className="w-full sm:w-1/4 flex-shrink-0">
                        <Image
                            src={anime.images.jpg.large_image_url}
                            alt={anime.title}
                            width={225}
                            height={320}
                            className="rounded-lg shadow-md w-full h-auto object-cover"
                            data-ai-hint="anime poster"
                        />
                    </div>
                  <div className="flex-1 space-y-3">
                    <h3 className="text-xl font-bold">{anime.title}</h3>
                    <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                        {anime.score && <StarRating rating={anime.score} />}
                        <span className="mx-1">·</span>
                        {anime.year && <div className="flex items-center gap-1.5"><Calendar className="w-4 h-4"/><span>{anime.year}</span></div>}
                        <span className="mx-1">·</span>
                        {anime.episodes && <div className="flex items-center gap-1.5"><Tv className="w-4 h-4" /><span>{anime.episodes} episodes</span></div>}
                    </div>
                    <div className="flex flex-wrap gap-2 pt-1">
                        {anime.genres.slice(0, 4).map(genre => (
                            <Badge key={genre.mal_id} variant="secondary">{genre.name}</Badge>
                        ))}
                    </div>
                    <p className="text-sm text-foreground/80 pt-2 max-h-24 overflow-y-auto">
                        {anime.synopsis || "No synopsis available."}
                    </p>
                    <Button asChild size="sm" className="mt-2">
                      <Link href={anime.url} target="_blank">
                        View on MyAnimeList
                        <ArrowUpRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
             <div className="flex flex-col items-center justify-center h-full text-center py-20">
                <Frown className="mx-auto h-16 w-16 text-muted-foreground" />
                <h3 className="mt-4 text-2xl font-semibold">No Results Found</h3>
                <p className="mt-2 text-muted-foreground">Sorry, we couldn&apos;t find any anime matching your search.</p>
            </div>
          )}
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
};

SearchResults.displayName = "SearchResults";
export default memo(SearchResults);
