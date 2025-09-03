'use server';

/**
 * @fileOverview A service for interacting with anime data in Firestore.
 *
 * - getAnimeRecommendations - A function that retrieves anime recommendations from Firestore.
 */

import { firestore } from '@/lib/firebase';
import type { Anime } from '@/lib/types';
import { collection, query, where, orderBy, limit, getDocs } from 'firebase/firestore';

export async function getAnimeRecommendations(genre: string, ageRating: string): Promise<Anime[]> {
  const animeCollection = collection(firestore, 'anime');
  
  const q = query(
    animeCollection,
    where('genre', '==', genre),
    where('ageRating', '==', ageRating),
    orderBy('rating', 'desc'),
    limit(3)
  );

  const querySnapshot = await getDocs(q);
  
  if (querySnapshot.empty) {
    return [];
  }

  const recommendations = querySnapshot.docs.map(doc => doc.data() as Anime);
  
  return recommendations;
}
