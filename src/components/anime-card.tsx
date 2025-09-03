
import Link from "next/link";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import StarRating from "@/components/star-rating";
import type { Anime } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, Heart, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface AnimeCardProps {
  anime: Anime;
  isLiked?: boolean;
  onLikeToggle?: () => void;
  onRemove?: () => void;
}

const AnimeCard = ({ anime, isLiked, onLikeToggle, onRemove }: AnimeCardProps) => {
  return (
    <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 ease-in-out hover:shadow-xl dark:hover:shadow-2xl hover:-translate-y-2 bg-card hover:border-primary/30 shadow-md dark:shadow-none">
      <CardHeader className="relative">
        <CardTitle className="text-xl font-bold pr-10">{anime.title}</CardTitle>
        <div className="flex items-center justify-between gap-2 text-sm pt-2">
          <Badge variant="secondary" className="font-sans">{anime.genre}</Badge>
          <Badge variant="outline" className="font-sans">Age: {anime.ageRating}</Badge>
        </div>
        {onLikeToggle && (
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-4 right-4 h-8 w-8 rounded-full"
            onClick={onLikeToggle}
          >
            <Heart className={cn("h-5 w-5 transition-colors", isLiked ? 'text-red-500 fill-current' : 'text-muted-foreground')} />
            <span className="sr-only">Like</span>
          </Button>
        )}
      </CardHeader>
      <CardContent className="p-6 pt-0 space-y-3 flex flex-col flex-grow">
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
        {onRemove && (
          <Button variant="destructive" size="sm" className="w-full" onClick={onRemove}>
            Remove from list
            <X className="ml-2 h-4 w-4" />
          </Button>
        )}
      </CardFooter>
    </Card>
  );
};

export default AnimeCard;
