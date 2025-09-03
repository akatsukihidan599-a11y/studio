
import { memo } from 'react';
import { Star, StarHalf } from 'lucide-react';

interface StarRatingProps {
  rating: number; // Rating out of 10
  className?: string;
}

const StarRating = ({ rating, className }: StarRatingProps) => {
  const totalStars = 5;
  const scaledRating = Math.max(0, Math.min(10, rating)) / 2;
  const fullStars = Math.floor(scaledRating);
  const hasHalfStar = scaledRating - fullStars >= 0.5;
  const emptyStars = totalStars - fullStars - (hasHalfStar ? 1 : 0);

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="flex items-center gap-0.5">
        {[...Array(fullStars)].map((_, i) => (
          <Star key={`full-${i}`} className="w-5 h-5 text-yellow-400" fill="currentColor" />
        ))}
        {hasHalfStar && <StarHalf key="half" className="w-5 h-5 text-yellow-400" fill="currentColor" />}
        {[...Array(emptyStars)].map((_, i) => (
           <Star key={`empty-${i}`} className="w-5 h-5 text-muted-foreground/30" fill="currentColor" />
        ))}
      </div>
       <span className="text-sm font-medium text-foreground/80">{rating.toFixed(1)}</span>
    </div>
  );
};

StarRating.displayName = "StarRating";
export default memo(StarRating);
