
import { memo } from 'react';
import Link from "next/link";
import Image from "next/image";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import StarRating from "@/components/star-rating";
import type { Anime } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, Heart, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Skeleton } from './ui/skeleton';

interface AnimeCardProps {
  anime: Anime;
  isLiked?: boolean;
  onLikeToggle?: () => void;
  onRemove?: () => void;
}

const AnimeCard = ({ anime, isLiked, onLikeToggle, onRemove }: AnimeCardProps) => {
  return (
    <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 ease-in-out hover:shadow-xl dark:hover:shadow-2xl hover:-translate-y-2 bg-card hover:border-primary/30 shadow-md dark:shadow-none">
      <CardHeader className="relative p-0">
        <div className="relative h-48 w-full overflow-hidden">
            <Image
                src={anime.imageURL}
                alt={`Poster for ${anime.title}`}
                layout="fill"
                objectFit="cover"
                className="transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
        </div>
        <div className='p-6 pb-2 absolute bottom-0 w-full'>
            <CardTitle className="text-xl font-bold text-white">{anime.title}</CardTitle>
            <div className="flex items-center justify-between gap-2 text-sm pt-2">
              <Badge variant="secondary" className="font-sans">{anime.genre}</Badge>
              <Badge variant="outline" className="font-sans text-white border-white/50">{anime.ageRating}</Badge>
            </div>
        </div>

        {onLikeToggle && (
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-2 right-2 h-10 w-10 rounded-full bg-black/30 hover:bg-black/60 text-white"
            onClick={onLikeToggle}
          >
            <Heart className={cn("h-5 w-5 transition-all", isLiked ? 'text-red-500 fill-red-500' : 'text-white')} />
            <span className="sr-only">Like</span>
          </Button>
        )}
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

AnimeCard.displayName = "AnimeCard";
export default memo(AnimeCard);
