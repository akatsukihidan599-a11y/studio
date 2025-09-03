
import { firestore } from '@/lib/firebase';
import type { Anime } from '@/lib/types';
import { collection, query, where, onSnapshot, orderBy, Unsubscribe } from 'firebase/firestore';

// A placeholder for user authentication. In a real app, you'd get this from the session.
const getUserId = () => 'default-user';

export function listenToLikedAnime(
  callback: (animes: Anime[]) => void,
  onError: (error: Error) => void
): Unsubscribe {
  const userId = getUserId();
  const q = query(
    collection(firestore, 'myList'),
    where("userId", "==", userId),
    orderBy("timestamp", "desc")
  );

  const unsubscribe = onSnapshot(q, (querySnapshot) => {
    const likedAnime: Anime[] = [];
    querySnapshot.forEach((doc) => {
      likedAnime.push({ id: doc.id, ...doc.data() } as Anime);
    });
    callback(likedAnime);
  }, (error) => {
    console.error("Error listening to liked anime:", error);
    if (error.message.includes('requires an index')) {
        console.error("Firestore index required. Please create a composite index on 'myList' collection for fields 'userId' (ascending) and 'timestamp' (descending).");
        onError(new Error("Database setup needed. See console for details."));
    } else {
        onError(new Error("Failed to listen for updates to your list."));
    }
  });

  return unsubscribe;
}
