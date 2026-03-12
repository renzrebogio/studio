
"use client";

import { MainLayout } from "@/components/layout/main-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ChevronLeft, Sparkles, Wand2, Share2, MoreHorizontal, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { summarizeNotes } from "@/ai/flows/summarize-notes-flow";
import { generateStudyMaterials } from "@/ai/flows/generate-study-materials-flow";
import { useToast } from "@/hooks/use-toast";

export default function NoteDetailPage({ params }: { params: { id: string } }) {
  const [activeTab, setActiveTab] = useState("content");
  const [isSummarizing, setIsSummarizing] = useState(false);
  const [summary, setSummary] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();

  const handleSummarize = async () => {
    setIsSummarizing(true);
    try {
      const res = await summarizeNotes({ textNotes: "Photosynthesis is the process by which green plants and some other organisms use sunlight to synthesize foods from carbon dioxide and water. Photosynthesis in plants generally involves the green pigment chlorophyll and generates oxygen as a byproduct." });
      setSummary(res.summary);
      setActiveTab("summary");
      toast({ title: "Success", description: "Summary generated successfully!" });
    } catch (e) {
      toast({ title: "Error", description: "Failed to generate summary.", variant: "destructive" });
    } finally {
      setIsSummarizing(false);
    }
  };

  const handleGenerateMaterials = async () => {
    setIsGenerating(true);
    try {
      // Logic would typically save these to Firestore
      toast({ title: "Working...", description: "Creating your study deck..." });
      await new Promise(r => setTimeout(r, 2000));
      toast({ title: "Deck Created", description: "Flashcards are ready to review!" });
    } catch (e) {
      toast({ title: "Error", description: "Failed to create materials.", variant: "destructive" });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        <header className="flex items-center gap-4">
          <Link href="/notes">
            <Button variant="ghost" size="icon" className="rounded-full">
              <ChevronLeft className="h-6 w-6" />
            </Button>
          </Link>
          <div className="flex-1">
            <h1 className="text-xl font-headline line-clamp-1">Photosynthesis Notes</h1>
          </div>
          <Button variant="ghost" size="icon">
            <Share2 className="h-5 w-5" />
          </Button>
        </header>

        <div className="flex gap-2">
          <Button 
            variant="secondary" 
            className="flex-1 gap-2" 
            onClick={handleSummarize}
            disabled={isSummarizing}
          >
            <Sparkles className="h-4 w-4" />
            {isSummarizing ? "Summarizing..." : "Summarize"}
          </Button>
          <Button 
            className="flex-1 gap-2"
            onClick={handleGenerateMaterials}
            disabled={isGenerating}
          >
            <Wand2 className="h-4 w-4" />
            {isGenerating ? "Generating..." : "Study Deck"}
          </Button>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="w-full grid grid-cols-2">
            <TabsTrigger value="content">Content</TabsTrigger>
            <TabsTrigger value="summary">AI Summary</TabsTrigger>
          </TabsList>
          
          <TabsContent value="content" className="mt-4">
            <Card className="border-none shadow-none bg-transparent">
              <CardContent className="p-0 leading-relaxed space-y-4">
                <p>
                  Photosynthesis is a process used by plants and other organisms to convert light energy into chemical energy that, through cellular respiration, can later be released to fuel the organism&apos;s activities.
                </p>
                <h3 className="font-bold text-lg">The Main Reaction</h3>
                <p>
                  The chemical equation for photosynthesis is 6CO2 + 6H2O + Light Energy → C6H12O6 + 6O2.
                </p>
                <p>
                  This means that six carbon dioxide molecules and six water molecules are converted by light energy into a sugar molecule and six oxygen molecules.
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="summary" className="mt-4">
            <Card className="bg-primary/5 border-primary/20">
              <CardContent className="p-6">
                {summary ? (
                  <div className="prose prose-sm dark:prose-invert">
                    <p>{summary}</p>
                    <div className="mt-4 pt-4 border-t border-primary/10 flex items-center gap-2 text-primary font-medium text-sm">
                      <CheckCircle2 className="h-4 w-4" />
                      AI Generated Summary
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-12 text-muted-foreground">
                    <Sparkles className="h-10 w-10 mx-auto mb-4 opacity-20" />
                    <p>No summary generated yet.</p>
                    <Button variant="link" onClick={handleSummarize}>Click to generate</Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </MainLayout>
  );
}
