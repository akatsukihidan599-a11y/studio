import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import StarRating from "@/components/star-rating";
import type { Anime } from "@/lib/types";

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
    </Card>
  );
};

export default AnimeCard;
