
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

// Types for Jikan API response
export interface JikanResponse {
  pagination: {
    last_visible_page: number;
    has_next_page: boolean;
    current_page: number;
    items: {
      count: number;
      total: number;
      per_page: number;
    };
  };
  data: JikanAnime[];
}

export interface JikanAnime {
  mal_id: number;
  url: string;
  images: {
    jpg: {
      image_url: string;
      small_image_url: string;
      large_image_url: string;
    };
    webp: {
      image_url: string;
      small_image_url: string;
      large_image_url: string;
    };
  };
  title: string;
  title_english: string | null;
  title_japanese: string;
  episodes: number | null;
  status: string;
  rating: string; // e.g. "PG-13 - Teens 13 or older"
  score: number | null;
  synopsis: string | null;
  year: number | null;
  genres: {
    mal_id: number;
    type: string;
    name: string;
    url: string;
  }[];
}
