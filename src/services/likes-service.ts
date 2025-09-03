
import { firestore } from '@/lib/firebase';
import { collection, query, where, orderBy, onSnapshot, Unsubscribe } from 'firebase/firestore';
import type { Anime } from '@/lib/types';

// This is a placeholder for user management. 
// In a real app, you'd get this from an auth session.
const getUserId = () => {
  return "default-user";
}

export function listenToLikedAnime(
  callback: (animes: Anime[]) => void,
  onError: (error: Error) => void
): Unsubscribe {
  const userId = getUserId();
  console.log(`Listening for liked anime for user: ${userId}`);
  const q = query(
    collection(firestore, 'userLikes'),
    where("userId", "==", userId),
    orderBy("dateAdded", "desc")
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
        console.error("Firestore index required. Please create a composite index on 'userLikes' collection for fields 'userId' (ascending) and 'dateAdded' (descending).");
    }
    onError(new Error("Failed to listen for updates to your list."));
  });

  return unsubscribe;
}
