import Link from "next/link";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import StarRating from "@/components/star-rating";
import type { Anime } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";

interface AnimeCardProps {
  anime: Anime;
}

const AnimeCard = ({ anime }: AnimeCardProps) => {
  return (
    <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 ease-in-out hover:shadow-xl dark:hover:shadow-2xl hover:-translate-y-2 bg-background/50 dark:bg-card/50 dark:backdrop-blur-lg border dark:border-border/20 hover:border-primary/30 dark:hover:border-primary/50 shadow-md">
      <CardHeader>
        <CardTitle className="text-xl font-bold">{anime.title}</CardTitle>
        <div className="flex items-center justify-between gap-2 text-sm pt-2">
          <Badge variant="secondary" className="font-sans">{anime.genre}</Badge>
          <Badge variant="outline" className="font-sans">Age: {anime.ageRating}</Badge>
        </div>
      </CardHeader>
      <CardContent className="p-6 pt-0 space-y-3 flex flex-col flex-grow">
        <StarRating rating={anime.rating} />
        <CardDescription className="text-sm flex-grow pt-4 border-t border-border/50 text-foreground/80">
          {anime.description}
        </CardDescription>
      </CardContent>
      <CardFooter className="p-6 pt-0 mt-auto">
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

export default AnimeCard;
