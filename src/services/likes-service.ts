
import { db } from "@/lib/firebase";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import type { Anime } from "@/lib/types";

const LIKES_COLLECTION = 'myList';

export function listenToLikedAnime(
  callback: (anime: Anime[]) => void,
  onError: (error: Error) => void
): () => void {
  const q = query(collection(db, LIKES_COLLECTION), orderBy("timestamp", "desc"));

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
      // Check if the error message suggests a missing index or permission denied
      if (error.message.includes("indexes")) {
        console.error(
          "Firestore index missing. Please create a composite index for the 'myList' collection on 'timestamp' descending."
        );
        onError(
          new Error(
            "Database requires a new index. Please check the server logs for instructions on how to create it in the Firebase console."
          )
        );
      } else if (error.message.toLowerCase().includes('permission_denied')) {
        console.error(
          "Firestore permission denied. Please check your Firestore security rules."
        );
         onError(
          new Error(
            "Permission denied. Please check your Firestore security rules to allow reads from the 'myList' collection. You may need to enable the Firestore API in your Google Cloud project."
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
