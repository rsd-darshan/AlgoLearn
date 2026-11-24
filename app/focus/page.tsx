import type { Metadata } from "next";
import { FocusZoneProvider } from "@/lib/focus-zone/focus-context";
import { FocusZoneShell } from "@/components/focus-zone/focus-zone-shell";

export const metadata: Metadata = {
  title: "Focus Zone",
  description: "Distraction-free learning workspace with whiteboard, website workspace, and AI mentor",
};

export default function FocusPage() {
  return (
    <FocusZoneProvider>
      <div className="h-screen w-full bg-white">
        <FocusZoneShell />
      </div>
    </FocusZoneProvider>
  );
}
