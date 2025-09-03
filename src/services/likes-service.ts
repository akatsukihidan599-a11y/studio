
import { db } from "@/lib/firebase";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import type { Anime } from "@/lib/types";

const FAVORITES_COLLECTION = 'favorites';

export function listenToLikedAnime(
  callback: (anime: Anime[]) => void,
  onError: (error: Error) => void
): () => void {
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
      callback(likedAnime);
    },
    (error) => {
      console.error("Error listening to liked anime:", error);
      if (error.message.includes("indexes")) {
        console.error(
          "Firestore index missing. Please create a composite index for the 'favorites' collection on 'timestamp' descending."
        );
        onError(
          new Error(
            "Database requires a new index. Please check the server logs for instructions on how to create it in the Firebase console."
          )
        );
      } else if (error.message.toLowerCase().includes('permission_denied') || error.message.toLowerCase().includes('failed to get document because the client is offline')) {
        console.error(
          "Firestore permission denied or API not enabled. Please check your Firestore security rules and ensure the API is enabled in your Google Cloud project."
        );
         onError(
          new Error(
            "Permission denied or Firestore not enabled. Please check your Firestore security rules and ensure the Firestore API is enabled in your Google Cloud project."
          )
        );
      }
      else {
        onError(error);
      }
    }
  );

  return unsubscribe;
}
