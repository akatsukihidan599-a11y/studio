
'use server';

import { db } from "@/lib/firebase";
import type { Anime } from "@/lib/types";
import { collection, addDoc, query, where, getDocs, writeBatch, serverTimestamp } from "firebase/firestore";

const FAVORITES_COLLECTION = 'favorites';

export async function likeAnime(anime: Omit<Anime, 'id'>) {
  console.log(`Attempting to like anime: ${anime.title} (ID: ${anime.animeId})`);
  if (!anime.animeId) {
    console.error('likeAnime error: animeId is required.');
    throw new Error('animeId is required to like an anime.');
  }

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
    console.log(`Successfully liked anime. Document written with ID: ${docRef.id}`);
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error("Error liking anime: ", error);
    throw new Error("Failed to like anime.");
  }
}

export async function unlikeAnime(animeId: string) {
  console.log(`Attempting to unlike anime ID: ${animeId}`);
  if (!animeId) {
    console.error('unlikeAnime error: animeId is required.');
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
      console.log(`Preparing to delete document: ${doc.id}`);
      batch.delete(doc.ref);
    });

    await batch.commit();
    console.log(`Successfully unliked anime ID: ${animeId}`);
    
    return { success: true };
  } catch (error) {
    console.error("Error unliking anime: ", error);
    throw new Error("Failed to unlike anime.");
  }
}
