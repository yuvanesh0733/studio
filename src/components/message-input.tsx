
"use client";

import * as React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Send, Sparkles, LoaderCircle, Paperclip, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { intelligentFormat } from "@/ai/flows/intelligent-formatting";
import type { Attachment } from "@/types";

type MessageInputProps = {
  onSendMessage: (content: string, attachment?: Attachment) => void;
};

export function MessageInput({ onSendMessage }: MessageInputProps) {
  const [inputValue, setInputValue] = React.useState("");
  const [attachment, setAttachment] = React.useState<Attachment | null>(null);
  const [isFormatting, setIsFormatting] = React.useState(false);
  const { toast } = useToast();
  const textareaRef = React.useRef<HTMLTextAreaElement>(null);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim() || attachment) {
      onSendMessage(inputValue, attachment as Attachment | undefined);
      setInputValue("");
      setAttachment(null);
    }
  };
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const isImage = file.type.startsWith('image/');
      // In a real app, you would upload this file to a storage service
      // and get a URL back. For now, we'll use a placeholder.
      const newAttachment: Attachment = {
          name: file.name,
          type: isImage ? 'image' : 'file',
          url: isImage ? URL.createObjectURL(file) : `https://placehold.co/1x1.png`, // Placeholder for non-images
          size: `${(file.size / 1024).toFixed(2)} KB`
      };
      setAttachment(newAttachment);
    }
  };
  
  const handleAttachmentClick = () => {
    fileInputRef.current?.click();
  }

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
        {attachment && (
            <div className="relative p-2 mb-2 border rounded-lg bg-card max-w-xs">
                {attachment.type === 'image' && (
                    <Image src={attachment.url} alt={attachment.name} width={100} height={100} className="rounded-md object-cover" />
                )}
                <div className="text-sm mt-1">
                    <p className="font-semibold truncate">{attachment.name}</p>
                    <p className="text-xs text-muted-foreground">{attachment.size}</p>
                </div>
                 <Button type="button" variant="ghost" size="icon" className="absolute top-0 right-0 h-6 w-6" onClick={() => setAttachment(null)}>
                    <X className="h-4 w-4" />
                </Button>
            </div>
        )}
        <Textarea
          ref={textareaRef}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type a message or attach a file..."
          className="pr-36 min-h-[48px]"
          rows={1}
        />
        <div className="absolute right-2 top-1/2 -translate-y-1/2 flex gap-1">
          <Button type="button" variant="ghost" size="icon" onClick={handleAttachmentClick} aria-label="Attach file">
            <Paperclip className="size-5 text-muted-foreground" />
          </Button>
          <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" />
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
          <Button type="submit" size="icon" disabled={!inputValue.trim() && !attachment} aria-label="Send Message">
            <Send className="size-5" />
          </Button>
        </div>
      </form>
    </div>
  );
}
