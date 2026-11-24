"use client";

import { useFocusZone } from "@/lib/focus-zone/focus-context";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AlgoBotChat } from "./algobot-chat";
import { AlgoBotStatus } from "./algobot-status";
import { MessageSquare, TrendingUp } from "lucide-react";

export function AlgoBotPanel() {
  const { session } = useFocusZone();
  const botState = session.algoBot;

  return (
    <div className="flex h-full flex-col bg-background border-l">
      <Tabs defaultValue="chat" className="flex flex-col h-full">
        <TabsList className="mx-3 mt-2 w-auto">
          <TabsTrigger value="chat" className="flex items-center gap-2">
            <MessageSquare className="h-4 w-4" />
            Chat
          </TabsTrigger>
          <TabsTrigger value="stats" className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4" />
            Stats
          </TabsTrigger>
        </TabsList>

        <TabsContent value="chat" className="flex-1 overflow-hidden flex flex-col">
          <AlgoBotChat />
        </TabsContent>

        <TabsContent value="stats" className="flex-1 overflow-y-auto">
          <AlgoBotStatus />
        </TabsContent>
      </Tabs>
    </div>
  );
}
