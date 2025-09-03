import Link from "next/link";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import StarRating from "@/components/star-rating";
import type { Anime } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";

interface AnimeCardProps {
  anime: Omit<Anime, 'imageURL'>;
}

const AnimeCard = ({ anime }: AnimeCardProps) => {
  return (
    <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-1 bg-card">
      <CardHeader className="p-4 pb-2">
        <CardTitle className="text-xl font-headline">{anime.title}</CardTitle>
      </CardHeader>
      <CardContent className="p-4 pt-2 space-y-3 flex flex-col flex-grow">
        <div className="flex items-center justify-between gap-2 text-sm">
          <Badge variant="secondary" className="font-sans">{anime.genre}</Badge>
          <Badge variant="outline" className="font-sans">Age: {anime.ageRating}</Badge>
        </div>
        <StarRating rating={anime.rating} />
        <CardDescription className="text-sm flex-grow pt-2 border-t border-border/50">
          {anime.description}
        </CardDescription>
      </CardContent>
      <CardFooter className="p-4 pt-0">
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
