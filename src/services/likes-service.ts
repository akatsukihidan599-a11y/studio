'use server';

import { firestore } from '@/lib/firebase';
import { collection, addDoc, getDocs, query, where, deleteDoc, doc } from 'firebase/firestore';
import type { Anime } from '@/lib/types';

// This is a placeholder for user management. 
// In a real app, you'd get this from an auth session.
const getUserId = () => {
  return "default-user";
}

export async function addLikedAnime(anime: Anime) {
  const userId = getUserId();
  const animeWithUserId = { ...anime, userId };
  
  const docRef = await addDoc(collection(firestore, 'userLikes'), animeWithUserId);
  return docRef.id;
}

export async function removeLikedAnime(animeId: string) {
  const userId = getUserId();
  const q = query(collection(firestore, 'userLikes'), where("userId", "==", userId), where("title", "==", animeId));
  const querySnapshot = await getDocs(q);
  
  querySnapshot.forEach((document) => {
    deleteDoc(doc(firestore, 'userLikes', document.id));
  });
}


export async function getLikedAnime() {
  const userId = getUserId();
  const q = query(collection(firestore, 'userLikes'), where("userId", "==", userId));
  const querySnapshot = await getDocs(q);
  
  const likedAnime: Anime[] = [];
  querySnapshot.forEach((doc) => {
    likedAnime.push({ id: doc.id, ...doc.data() } as Anime);
  });

  return likedAnime;
}