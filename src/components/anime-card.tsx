import Image from "next/image";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import StarRating from "@/components/star-rating";
import type { Anime } from "@/lib/types";

interface AnimeCardProps {
  anime: Anime;
}

const AnimeCard = ({ anime }: AnimeCardProps) => {
  const aiHint = anime.title.split(' ').slice(0, 2).join(' ');

  return (
    <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-1 bg-background">
      <CardHeader className="p-0">
        <div className="relative aspect-[2/3] w-full">
          <Image
            src={anime.imageURL}
            alt={`Poster for ${anime.title}`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover"
            data-ai-hint={aiHint}
          />
        </div>
      </CardHeader>
      <CardContent className="p-4 space-y-3 flex flex-col flex-grow">
        <CardTitle className="text-lg font-headline line-clamp-1">{anime.title}</CardTitle>
        <div className="flex items-center justify-between gap-2 text-sm">
          <Badge variant="secondary" className="font-sans">{anime.genre}</Badge>
          <Badge variant="outline" className="font-sans">Age: {anime.ageRating}</Badge>
        </div>
        <StarRating rating={anime.rating} />
        <CardDescription className="text-sm line-clamp-3 flex-grow">
          {anime.description}
        </CardDescription>
      </CardContent>
    </Card>
  );
};

export default AnimeCard;
