export interface Anime {
  title: string;
  genre: string;
  ageRating: string;
  rating: number;
  description: string;
  imageURL: string;
  malURL?: string;
  id?: string; // Add optional id for Firestore documents
}
