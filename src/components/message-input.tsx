
"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Send, Sparkles, LoaderCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { intelligentFormat } from "@/ai/flows/intelligent-formatting";

type MessageInputProps = {
  onSendMessage: (content: string) => void;
};

export function MessageInput({ onSendMessage }: MessageInputProps) {
  const [inputValue, setInputValue] = React.useState("");
  const [isFormatting, setIsFormatting] = React.useState(false);
  const { toast } = useToast();
  const textareaRef = React.useRef<HTMLTextAreaElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      onSendMessage(inputValue);
      setInputValue("");
    }
  };

  const handleAiFormat = async () => {
    if (!inputValue.trim()) return;
    setIsFormatting(true);
    try {
      const result = await intelligentFormat({ message: inputValue });
      setInputValue(result.formattedMessage);
    } catch (error) {
      console.error("AI formatting failed:", error);
      toast({
        variant: "destructive",
        title: "Formatting Failed",
        description: "The AI formatter could not process your message.",
      });
    } finally {
      setIsFormatting(false);
      textareaRef.current?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className="p-4 border-t bg-background shrink-0">
      <form onSubmit={handleSubmit} className="relative">
        <Textarea
          ref={textareaRef}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type a message..."
          className="pr-24 min-h-[48px]"
          rows={1}
        />
        <div className="absolute right-2 top-1/2 -translate-y-1/2 flex gap-1">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={handleAiFormat}
            disabled={isFormatting || !inputValue.trim()}
            aria-label="Intelligent Formatting"
          >
            {isFormatting ? (
              <LoaderCircle className="size-5 animate-spin" />
            ) : (
              <Sparkles className="size-5 text-muted-foreground" />
            )}
          </Button>
          <Button type="submit" size="icon" disabled={!inputValue.trim()} aria-label="Send Message">
            <Send className="size-5" />
          </Button>
        </div>
      </form>
    </div>
  );
}
