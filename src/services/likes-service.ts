
'use server';

import { firestore } from '@/lib/firebase';
import { collection, addDoc, getDocs, query, where, deleteDoc, doc, serverTimestamp } from 'firebase/firestore';
import type { Anime } from '@/lib/types';

// This is a placeholder for user management. 
// In a real app, you'd get this from an auth session.
const getUserId = () => {
  return "default-user";
}

export async function addLikedAnime(anime: Anime) {
  const userId = getUserId();
  
  // Use anime title as a pseudo-ID to check for existence
  const animeId = anime.title; 

  const animeData = {
    userId,
    animeId, // Using title as a simple ID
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
  return docRef.id;
}

export async function removeLikedAnime(docId: string) {
  await deleteDoc(doc(firestore, 'userLikes', docId));
}

export async function getLikedAnime(): Promise<Anime[]> {
  const userId = getUserId();
  const q = query(collection(firestore, 'userLikes'), where("userId", "==", userId));
  const querySnapshot = await getDocs(q);
  
  const likedAnime: Anime[] = [];
  querySnapshot.forEach((doc) => {
    likedAnime.push({ id: doc.id, ...doc.data() } as Anime);
  });

  return likedAnime;
}
