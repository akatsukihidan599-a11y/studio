
"use client";

import { Frown } from "lucide-react";

export default function MyListPage() {
  return (
    <main className="min-h-screen w-full flex flex-col items-center justify-start p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-6xl mx-auto pt-16 text-center">
        <Frown className="mx-auto h-16 w-16 text-muted-foreground" />
        <h1 className="mt-4 text-4xl font-bold tracking-tight">My List is Empty</h1>
        <p className="mt-2 text-muted-foreground">
          You haven't added any anime to your list yet.
        </p>
      </div>
    </main>
  );
}
