
"use client";

import { MainLayout } from "@/components/layout/main-layout";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { 
  User, 
  Settings, 
  Bell, 
  Shield, 
  HelpCircle, 
  LogOut, 
  ChevronRight,
  BarChart3,
  Moon
} from "lucide-react";
import { Switch } from "@/components/ui/switch";

export default function ProfilePage() {
  const menuItems = [
    { icon: User, label: "Edit Profile", extra: null },
    { icon: Bell, label: "Notifications", extra: null },
    { icon: Moon, label: "Dark Mode", extra: <Switch /> },
    { icon: Shield, label: "Privacy & Security", extra: null },
    { icon: HelpCircle, label: "Help Center", extra: null },
  ];

  return (
    <MainLayout>
      <div className="space-y-6">
        <header className="flex flex-col items-center py-6">
          <div className="relative">
            <Avatar className="h-24 w-24 border-4 border-background shadow-xl">
              <AvatarImage src="https://picsum.photos/seed/user1/200/200" />
              <AvatarFallback>AS</AvatarFallback>
            </Avatar>
            <div className="absolute bottom-0 right-0 h-6 w-6 bg-green-500 border-2 border-white rounded-full" />
          </div>
          <h1 className="text-2xl font-headline mt-4">Alex Sterling</h1>
          <p className="text-muted-foreground">Premium Scholar</p>
        </header>

        <section className="grid grid-cols-3 gap-4">
          {[
            { label: "Notes", count: "42" },
            { label: "Cards", count: "128" },
            { label: "Streak", count: "12d" },
          ].map((stat) => (
            <div key={stat.label} className="text-center p-3 bg-secondary/30 rounded-2xl">
              <div className="text-lg font-headline text-primary">{stat.count}</div>
              <div className="text-[10px] uppercase tracking-wider font-bold text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </section>

        <section className="space-y-2">
          <h2 className="text-sm font-bold text-muted-foreground px-2 mb-2 uppercase tracking-widest">Settings</h2>
          <Card className="border-none shadow-none bg-transparent">
            <CardContent className="p-0">
              <div className="bg-card rounded-2xl divide-y border shadow-sm overflow-hidden">
                {menuItems.map((item) => (
                  <div key={item.label} className="flex items-center justify-between p-4 hover:bg-secondary/20 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 bg-secondary/50 rounded-xl flex items-center justify-center">
                        <item.icon className="h-5 w-5 text-muted-foreground" />
                      </div>
                      <span className="font-medium">{item.label}</span>
                    </div>
                    {item.extra || <ChevronRight className="h-4 w-4 text-muted-foreground" />}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        <Button variant="ghost" className="w-full h-14 rounded-2xl text-destructive hover:text-destructive hover:bg-destructive/10 gap-2">
          <LogOut className="h-5 w-5" /> Sign Out
        </Button>
      </div>
    </MainLayout>
  );
}
