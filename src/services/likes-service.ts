
import { db } from "@/lib/firebase";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import type { Anime } from "@/lib/types";

const FAVORITES_COLLECTION = 'favorites';

export function listenToLikedAnime(
  callback: (anime: Anime[]) => void,
  onError: (error: Error) => void
): () => void {
  console.log(`Attaching listener to '${FAVORITES_COLLECTION}' collection.`);
  const q = query(collection(db, FAVORITES_COLLECTION), orderBy("timestamp", "desc"));

  const unsubscribe = onSnapshot(
    q,
    (querySnapshot) => {
      const likedAnime: Anime[] = [];
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        likedAnime.push({
          id: doc.id,
          animeId: data.animeId,
          title: data.title,
          genre: data.genre,
          ageRating: data.ageRating,
          rating: data.rating,
          description: data.description,
          malURL: data.malURL,
        });
      });
      console.log(`Listener received ${likedAnime.length} documents from '${FAVORITES_COLLECTION}'.`);
      callback(likedAnime);
    },
    (error) => {
      console.error(`Error listening to collection '${FAVORITES_COLLECTION}':`, error);
      if (error.message.includes("indexes")) {
        const helpfulError = new Error(
          "Database requires a new index. Please check the server logs for instructions on how to create it in the Firebase console."
        );
        console.error(helpfulError.message);
        onError(helpfulError);
      } else if (error.code === 'permission-denied') {
        const helpfulError = new Error(
            "Permission denied. Please check your Firestore security rules and ensure the API is enabled."
          );
        console.error(helpfulError.message);
        onError(helpfulError);
      } else {
        onError(new Error("An unexpected error occurred while fetching your favorites."));
      }
    }
  );

  return unsubscribe;
}
