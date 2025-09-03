
'use server';

import { firestore } from '@/lib/firebase';
import type { Anime } from '@/lib/types';
import { collection, addDoc, query, where, getDocs, deleteDoc, doc, Timestamp, orderBy } from 'firebase/firestore';

// A placeholder for user authentication. In a real app, you'd get this from the session.
const getUserId = () => 'default-user';

export async function addLikedAnime(anime: Anime): Promise<string> {
  const userId = getUserId();
  
  const docRef = await addDoc(collection(firestore, 'myList'), {
    userId,
    ...anime,
    timestamp: Timestamp.now(),
  });
  return docRef.id;
}

export async function removeLikedAnime(docId: string): Promise<void> {
  await deleteDoc(doc(firestore, 'myList', docId));
}

export async function getLikedAnime(): Promise<Anime[]> {
  const userId = getUserId();
  const q = query(
    collection(firestore, 'myList'),
    where("userId", "==", userId),
    orderBy("timestamp", "desc")
  );

  const querySnapshot = await getDocs(q);
  const likedAnime: Anime[] = [];
  querySnapshot.forEach((doc) => {
    likedAnime.push({ id: doc.id, ...doc.data() } as Anime);
  });
  
  return likedAnime;
}
