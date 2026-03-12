"use client";

import { MainLayout } from "@/components/layout/main-layout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Search, Plus, FileText, Camera, MoreVertical, BookOpen, Layers } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger,
  DialogDescription,
  DialogFooter
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";

export default function NotesPage() {
  const [search, setSearch] = useState("");

  const dummyNotes = [
    { id: "1", title: "Photosynthesis Notes", excerpt: "Chlorophyll absorbs sunlight primarily...", date: "Oct 24, 2023" },
    { id: "2", title: "French Vocabulary", excerpt: "Common phrases for daily conversation...", date: "Oct 22, 2023" },
    { id: "3", title: "Microeconomics Unit 1", excerpt: "Supply and demand curves explanation...", date: "Oct 20, 2023" },
  ];

  return (
    <MainLayout>
      <div className="space-y-6">
        <header className="flex items-center justify-between">
          <h1 className="text-3xl font-headline">My Notes</h1>
          <Dialog>
            <DialogTrigger asChild>
              <Button className="rounded-full">
                <Plus className="h-5 w-5 mr-2" /> New Note
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create New Note</DialogTitle>
                <DialogDescription>
                  Upload a text file, paste your notes, or take a photo of handwritten notes.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <Button variant="outline" className="h-24 flex flex-col gap-2">
                    <Camera className="h-8 w-8 text-primary" />
                    <span>Scan Photo</span>
                  </Button>
                  <Button variant="outline" className="h-24 flex flex-col gap-2">
                    <FileText className="h-8 w-8 text-primary" />
                    <span>Upload File</span>
                  </Button>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Or paste content here:</label>
                  <Textarea placeholder="Type or paste your study notes..." className="min-h-[150px]" />
                </div>
              </div>
              <DialogFooter>
                <Button className="w-full">Generate Summary</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </header>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search your notes..." 
            className="pl-10 bg-secondary/50 border-none rounded-xl"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="grid gap-4">
          {dummyNotes.map((note) => (
            <Card key={note.id} className="group hover:ring-2 hover:ring-primary/20 transition-all border-none shadow-sm">
              <Link href={`/notes/${note.id}`}>
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-2">
                      <div className="h-8 w-8 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                        <BookOpen className="h-4 w-4 text-primary" />
                      </div>
                      <h3 className="font-semibold text-lg">{note.title}</h3>
                    </div>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                    {note.excerpt}
                  </p>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span>{note.date}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Layers className="h-3 w-3" /> 12 Flashcards
                    </span>
                  </div>
                </CardContent>
              </Link>
            </Card>
          ))}
        </div>
      </div>
    </MainLayout>
  );
}
