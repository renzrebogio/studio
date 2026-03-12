
"use client";

import { useState } from "react";
import { MainLayout } from "@/components/layout/main-layout";
import { Button } from "@/components/ui/button";
import { ChevronLeft, X, Check, RotateCcw, Info } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const DUMMY_CARDS = [
  { front: "What is the primary pigment used in photosynthesis?", back: "Chlorophyll" },
  { front: "Chemical formula for Glucose?", back: "C6H12O6" },
  { front: "What gas do plants release as a byproduct?", back: "Oxygen (O2)" },
];

export default function FlashcardReviewPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [sessionResults, setSessionResults] = useState<{learned: number, skipped: number}>({learned: 0, skipped: 0});

  const card = DUMMY_CARDS[currentIndex];
  const progress = ((currentIndex + 1) / DUMMY_CARDS.length) * 100;

  const handleNext = (learned: boolean) => {
    setSessionResults(prev => ({
      learned: learned ? prev.learned + 1 : prev.learned,
      skipped: !learned ? prev.skipped + 1 : prev.skipped,
    }));

    if (currentIndex < DUMMY_CARDS.length - 1) {
      setIsFlipped(false);
      setTimeout(() => {
        setCurrentIndex(prev => prev + 1);
      }, 150);
    } else {
      // Handle end of deck
      alert("Deck finished! Great work.");
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background p-4">
      <header className="flex items-center justify-between mb-8">
        <Link href="/flashcards">
          <Button variant="ghost" size="icon">
            <X className="h-6 w-6" />
          </Button>
        </Link>
        <div className="flex-1 px-4">
          <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
            <div 
              className="h-full bg-primary transition-all duration-300" 
              style={{ width: `${progress}%` }} 
            />
          </div>
        </div>
        <span className="text-sm font-medium w-12 text-right">
          {currentIndex + 1}/{DUMMY_CARDS.length}
        </span>
      </header>

      <div className="flex-1 flex flex-col justify-center items-center gap-8">
        <div 
          className="relative w-full aspect-[3/4] max-w-sm perspective-1000 cursor-pointer"
          onClick={() => setIsFlipped(!isFlipped)}
        >
          <div className={cn(
            "relative w-full h-full transition-transform duration-500 transform-style-3d",
            isFlipped ? "rotate-y-180" : ""
          )}>
            {/* Front */}
            <div className="absolute inset-0 backface-hidden flex items-center justify-center bg-card rounded-3xl shadow-xl border p-8 text-center">
              <div className="space-y-4">
                <span className="text-xs font-bold text-primary uppercase tracking-widest">Question</span>
                <h2 className="text-2xl font-headline leading-tight">{card.front}</h2>
              </div>
            </div>

            {/* Back */}
            <div className="absolute inset-0 backface-hidden flex items-center justify-center bg-primary text-primary-foreground rounded-3xl shadow-xl p-8 text-center rotate-y-180">
              <div className="space-y-4">
                <span className="text-xs font-bold uppercase tracking-widest opacity-70">Answer</span>
                <h2 className="text-2xl font-headline leading-tight">{card.back}</h2>
              </div>
            </div>
          </div>
        </div>
        
        <p className="text-muted-foreground text-sm flex items-center gap-2">
          <Info className="h-4 w-4" /> Tap card to flip
        </p>
      </div>

      <footer className="mt-8 grid grid-cols-2 gap-4 pb-8">
        <Button 
          variant="outline" 
          size="lg" 
          className="h-16 rounded-2xl gap-2 border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700"
          onClick={() => handleNext(false)}
        >
          <RotateCcw className="h-5 w-5" /> Still learning
        </Button>
        <Button 
          size="lg" 
          className="h-16 rounded-2xl gap-2 bg-green-600 hover:bg-green-700"
          onClick={() => handleNext(true)}
        >
          <Check className="h-5 w-5" /> I got it
        </Button>
      </footer>

      <style jsx global>{`
        .perspective-1000 {
          perspective: 1000px;
        }
        .transform-style-3d {
          transform-style: preserve-3d;
        }
        .backface-hidden {
          backface-visibility: hidden;
        }
        .rotate-y-180 {
          transform: rotateY(180deg);
        }
      `}</style>
    </div>
  );
}
