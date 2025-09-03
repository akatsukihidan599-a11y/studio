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
  
  // Firestore will auto-generate an ID, so we don't need to pass `id`
  delete (animeWithUserId as Partial<Anime>).id;

  const docRef = await addDoc(collection(firestore, 'userLikes'), animeWithUserId);
  return docRef.id;
}

export async function removeLikedAnime(docId: string) {
  await deleteDoc(doc(firestore, 'userLikes', docId));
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
