
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Heart } from "lucide-react";
import Link from "next/link";

export default function MyListPage() {
  return (
    <main className="min-h-screen w-full flex flex-col items-center justify-start p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-6xl mx-auto pt-16">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-4xl font-bold tracking-tight">My List</h2>
        </div>
        <Card className="text-center py-20 shadow-lg">
          <Heart className="mx-auto h-16 w-16 text-muted-foreground" />
          <h3 className="mt-4 text-2xl font-semibold">Your List is Empty</h3>
          <p className="mt-2 text-muted-foreground">
            You haven't liked any anime yet. Go back to the homepage to find
            recommendations.
          </p>
          <Button asChild className="mt-6">
            <Link href="/">Back to Home</Link>
          </Button>
        </Card>
      </div>
    </main>
  );
}
