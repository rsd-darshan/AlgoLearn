import { PlaygroundShell } from "@/components/playground/playground-shell";

export const metadata = {
  title: "Playground",
  description:
    "AlgoLearn Java playground — run code and read line-by-line explanations as it executes.",
};

export default function PlaygroundPage() {
  return (
    <div className="flex h-full flex-col overflow-hidden">
      <PlaygroundShell />
    </div>
  );
}
