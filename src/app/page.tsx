
import { MainLayout } from "@/components/layout/main-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, Layers, PlusCircle, Timer, TrendingUp } from "lucide-react";
import Link from "next/link";

export default function Dashboard() {
  return (
    <MainLayout>
      <div className="space-y-6">
        <header className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-headline">Welcome, Alex</h1>
            <p className="text-muted-foreground">Ready to study today?</p>
          </div>
          <Button variant="outline" size="icon" className="rounded-full">
            <PlusCircle className="h-6 w-6" />
          </Button>
        </header>

        <div className="grid grid-cols-2 gap-4">
          <Card className="bg-primary text-primary-foreground">
            <CardContent className="pt-6">
              <div className="flex items-center gap-2 mb-2">
                <Timer className="h-4 w-4" />
                <span className="text-sm font-medium">Study Time</span>
              </div>
              <div className="text-2xl font-headline">12.5h</div>
              <div className="text-xs opacity-80">This week</div>
            </CardContent>
          </Card>
          <Card className="bg-accent text-accent-foreground">
            <CardContent className="pt-6">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="h-4 w-4" />
                <span className="text-sm font-medium">Progress</span>
              </div>
              <div className="text-2xl font-headline">84%</div>
              <div className="text-xs opacity-80">Mastery level</div>
            </CardContent>
          </Card>
        </div>

        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-headline">Recent Notes</h2>
            <Link href="/notes" className="text-sm text-primary font-medium">View all</Link>
          </div>
          <div className="space-y-3">
            {[
              { id: 1, title: "Modern Physics: Quantum Theory", date: "2 hours ago", color: "bg-blue-100" },
              { id: 2, title: "Cell Biology & Genetics", date: "Yesterday", color: "bg-teal-100" },
            ].map((note) => (
              <Card key={note.id} className="overflow-hidden">
                <Link href={`/notes/${note.id}`} className="flex items-center p-4 gap-4">
                  <div className={`h-12 w-12 rounded-xl flex items-center justify-center ${note.color}`}>
                    <BookOpen className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold">{note.title}</h3>
                    <p className="text-xs text-muted-foreground">{note.date}</p>
                  </div>
                </Link>
              </Card>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-headline">Flashcard Review</h2>
            <Link href="/flashcards" className="text-sm text-primary font-medium">Start session</Link>
          </div>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="h-14 w-14 rounded-full bg-secondary flex items-center justify-center">
                  <Layers className="h-7 w-7 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-lg">Daily Mastery</h3>
                  <p className="text-sm text-muted-foreground">42 cards ready for review</p>
                </div>
                <Button>Go</Button>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </MainLayout>
  );
}
