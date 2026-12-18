"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (error) {
      console.error("Failed to copy text:", error);
    }
  };

  return (
    <Button variant="ghost" className="text-primary" onClick={handleCopy}>
      {copied ? "Copied!" : "Copy"}
    </Button>
  );
}
