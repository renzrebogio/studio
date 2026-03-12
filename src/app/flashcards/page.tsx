
"use client";

import { MainLayout } from "@/components/layout/main-layout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Layers, Play, CheckCircle2, Clock } from "lucide-react";
import Link from "next/link";
import { Progress } from "@/components/ui/progress";

export default function FlashcardsPage() {
  const decks = [
    { id: "1", title: "Quantum Physics", cards: 24, learned: 18, lastPlayed: "2 days ago" },
    { id: "2", title: "Biology: Cells", cards: 42, learned: 35, lastPlayed: "Today" },
    { id: "3", title: "French Basics", cards: 50, learned: 5, lastPlayed: "1 week ago" },
  ];

  return (
    <MainLayout>
      <div className="space-y-6">
        <header>
          <h1 className="text-3xl font-headline">Flashcards</h1>
          <p className="text-muted-foreground">Master your subjects with spaced repetition.</p>
        </header>

        <div className="grid gap-4">
          {decks.map((deck) => {
            const progress = (deck.learned / deck.cards) * 100;
            return (
              <Card key={deck.id} className="overflow-hidden border-none shadow-sm">
                <CardContent className="p-5">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-bold text-xl mb-1">{deck.title}</h3>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Layers className="h-3 w-3" /> {deck.cards} cards
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" /> Last review: {deck.lastPlayed}
                        </span>
                      </div>
                    </div>
                    <Link href={`/flashcards/${deck.id}`}>
                      <Button size="icon" className="rounded-full h-12 w-12 shadow-lg">
                        <Play className="h-6 w-6 fill-current ml-1" />
                      </Button>
                    </Link>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-medium">
                      <span>{Math.round(progress)}% Mastery</span>
                      <span className="text-muted-foreground">{deck.learned}/{deck.cards} learned</span>
                    </div>
                    <Progress value={progress} className="h-2" />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <section className="bg-secondary/30 rounded-2xl p-6 mt-8">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 bg-accent text-white rounded-xl flex items-center justify-center">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <div className="flex-1">
              <h4 className="font-bold">Daily Goal</h4>
              <p className="text-sm text-muted-foreground">Learn 10 more cards to reach your daily goal.</p>
            </div>
          </div>
        </section>
      </div>
    </MainLayout>
  );
}
