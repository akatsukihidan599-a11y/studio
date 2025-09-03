
export interface Anime {
  id?: string; // Firestore document ID
  animeId: string; // Unique ID for the anime itself
  title: string;
  genre: string;
  ageRating: string;
  rating: number;
  description: string;
  malURL?: string;
}
