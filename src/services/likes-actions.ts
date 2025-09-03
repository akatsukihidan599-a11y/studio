
'use server';

import { db } from "@/lib/firebase";
import type { Anime } from "@/lib/types";
import { collection, addDoc, query, where, getDocs, writeBatch, serverTimestamp } from "firebase/firestore";

const FAVORITES_COLLECTION = 'favorites';

export async function likeAnime(anime: Omit<Anime, 'id'>) {
  if (!anime.animeId) {
    throw new Error('animeId is required to like an anime.');
  }

  // Check if the anime is already liked to prevent duplicates
  const q = query(collection(db, FAVORITES_COLLECTION), where("animeId", "==", anime.animeId));
  const querySnapshot = await getDocs(q);
  
  if (!querySnapshot.empty) {
    console.log(`Anime ${anime.title} is already liked.`);
    return { success: true, message: "Anime already liked." };
  }

  try {
    const docRef = await addDoc(collection(db, FAVORITES_COLLECTION), {
      ...anime,
      timestamp: serverTimestamp(),
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error("Error liking anime: ", error);
    throw new Error("Failed to like anime.");
  }
}

export async function unlikeAnime(animeId: string) {
  if (!animeId) {
    throw new Error('animeId is required to unlike an anime.');
  }

  try {
    const q = query(collection(db, FAVORITES_COLLECTION), where("animeId", "==", animeId));
    const querySnapshot = await getDocs(q);

    if (querySnapshot.empty) {
      console.log(`No anime with ID ${animeId} found to unlike.`);
      return { success: true, message: "Anime not found in list."};
    }

    const batch = writeBatch(db);
    querySnapshot.forEach(doc => {
      batch.delete(doc.ref);
    });

    await batch.commit();
    
    return { success: true };
  } catch (error) {
    console.error("Error unliking anime: ", error);
    throw new Error("Failed to unlike anime.");
  }
}
