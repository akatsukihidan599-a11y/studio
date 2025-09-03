
import { memo } from 'react';
import Link from "next/link";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import StarRating from "@/components/star-rating";
import type { Anime } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, Heart } from "lucide-react";

interface AnimeCardProps {
  anime: Anime;
  isLiked: boolean;
  onLikeToggle: (anime: Anime, isLiked: boolean) => void;
  isProcessing: boolean;
}

const AnimeCard = ({ anime, isLiked, onLikeToggle, isProcessing }: AnimeCardProps) => {
  return (
    <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 ease-in-out hover:shadow-xl dark:hover:shadow-2xl hover:-translate-y-2 bg-card hover:border-primary/30 shadow-md dark:shadow-none">
      <CardHeader>
        <div className="flex justify-between items-start gap-4">
          <CardTitle className="text-xl font-bold">{anime.title}</CardTitle>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 shrink-0"
            onClick={() => onLikeToggle(anime, isLiked)}
            disabled={isProcessing}
            aria-label={isLiked ? "Unlike" : "Like"}
          >
            <Heart className={`h-5 w-5 transition-all ${isLiked ? 'text-red-500 fill-current' : 'text-muted-foreground'}`} />
          </Button>
        </div>
        <div className="flex items-center justify-between gap-2 text-sm pt-2">
          <Badge variant="secondary" className="font-sans">{anime.genre}</Badge>
          <Badge variant="outline" className="font-sans">{anime.ageRating}</Badge>
        </div>
      </CardHeader>
      <CardContent className="p-6 pt-4 space-y-3 flex flex-col flex-grow">
        <StarRating rating={anime.rating} />
        <CardDescription className="text-sm flex-grow pt-4 border-t border-border/50 text-foreground/80">
          {anime.description}
        </CardDescription>
      </CardContent>
      <CardFooter className="p-6 pt-0 mt-auto flex items-center gap-2">
        {anime.malURL && (
          <Button asChild size="sm" className="w-full">
            <Link href={anime.malURL} target="_blank">
              View on MyAnimeList
              <ArrowUpRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        )}
      </CardFooter>
    </Card>
  );
};

AnimeCard.displayName = "AnimeCard";
export default memo(AnimeCard);
