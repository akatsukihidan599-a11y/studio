
'use server';

import { firestore } from '@/lib/firebase';
import { collection, addDoc, getDocs, query, where, deleteDoc, doc, serverTimestamp, orderBy } from 'firebase/firestore';
import type { Anime } from '@/lib/types';

// This is a placeholder for user management. 
// In a real app, you'd get this from an auth session.
const getUserId = () => {
  return "default-user";
}

export async function addLikedAnime(anime: Anime) {
  const userId = getUserId();
  console.log(`Adding anime for user: ${userId}`, anime);
  
  // Use anime title as a pseudo-ID to check for existence
  const q = query(collection(firestore, 'userLikes'), where("userId", "==", userId), where("title", "==", anime.title));
  
  try {
    const querySnapshot = await getDocs(q);

    if (!querySnapshot.empty) {
      console.warn("Anime already liked, not adding again.");
      // Return the existing document ID if needed, or null
      return querySnapshot.docs[0].id;
    }

    const animeData = {
      userId,
      title: anime.title,
      imageURL: anime.imageURL,
      genre: anime.genre,
      ageRating: anime.ageRating,
      rating: anime.rating,
      description: anime.description,
      malURL: anime.malURL,
      dateAdded: serverTimestamp(),
    };

    const docRef = await addDoc(collection(firestore, 'userLikes'), animeData);
    console.log("Anime added with ID: ", docRef.id);
    return docRef.id;
  } catch (error) {
    console.error("Error adding liked anime to Firestore:", error);
    throw new Error("Failed to like anime. Please try again.");
  }
}

export async function removeLikedAnime(docId: string) {
  console.log(`Removing anime with doc ID: ${docId}`);
  try {
    await deleteDoc(doc(firestore, 'userLikes', docId));
    console.log("Successfully removed anime.");
  } catch (error) {
    console.error("Error removing liked anime from Firestore:", error);
    throw new Error("Failed to remove anime. Please try again.");
  }
}

export async function getLikedAnime(): Promise<Anime[]> {
  const userId = getUserId();
  console.log(`Fetching liked anime for user: ${userId}`);
  const q = query(
    collection(firestore, 'userLikes'), 
    where("userId", "==", userId),
    orderBy("dateAdded", "desc")
  );
  
  try {
    const querySnapshot = await getDocs(q);
    
    const likedAnime: Anime[] = [];
    querySnapshot.forEach((doc) => {
      likedAnime.push({ id: doc.id, ...doc.data() } as Anime);
    });

    console.log(`Found ${likedAnime.length} liked anime.`);
    return likedAnime;
  } catch (error) {
    console.error("Error fetching liked anime:", error);
    // Suggest creating an index in the error message if applicable
    if (error instanceof Error && error.message.includes('requires an index')) {
        console.error("Firestore index required. Please create a composite index on 'userLikes' collection for fields 'userId' (ascending) and 'dateAdded' (descending).");
    }
    throw new Error("Failed to fetch your list. Please try again.");
  }
}
