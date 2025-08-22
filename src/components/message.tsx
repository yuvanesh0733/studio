
"use client";
import Image from "next/image";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn, parseMarkdownToHTML } from "@/lib/utils";
import type { Message as MessageType } from "@/types";
import { FileText, Download } from "lucide-react";
import { Button } from "./ui/button";


type MessageProps = {
  message: MessageType;
  isCurrentUser: boolean;
  isFirstInGroup: boolean;
};

export function Message({ message, isCurrentUser, isFirstInGroup }: MessageProps) {
  const { author, content, timestamp, attachment } = message;

  const renderAttachment = () => {
    if (!attachment) return null;

    if (attachment.type === 'image') {
        return (
            <div className="mt-2">
                <Image 
                    src={attachment.url} 
                    alt={attachment.name} 
                    width={300} 
                    height={200}
                    className="rounded-lg object-cover"
                />
            </div>
        )
    }
    
    return (
        <div className="mt-2 p-2.5 rounded-lg border flex items-center gap-3 bg-background/50">
            <div className="flex-shrink-0">
                <FileText className="size-8 text-muted-foreground" />
            </div>
            <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{attachment.name}</p>
                <p className="text-xs text-muted-foreground">{attachment.size}</p>
            </div>
            <Button asChild variant="ghost" size="icon" className="text-muted-foreground">
                <a href={attachment.url} download={attachment.name} >
                    <Download className="size-5" />
                </a>
            </Button>
        </div>
    )

  }

  return (
    <div
      className={cn(
        "flex items-start gap-3",
        isCurrentUser && "flex-row-reverse",
        !isFirstInGroup && (isCurrentUser ? "mr-11" : "ml-11")
      )}
    >
      {isFirstInGroup && (
         <div className="relative">
         <Avatar className="size-8">
           <AvatarImage src={`https://i.pravatar.cc/40?u=${author.id}`} alt={author.name} data-ai-hint="avatar" />
           <AvatarFallback>{author.name.charAt(0)}</AvatarFallback>
         </Avatar>
         {author.online && <div className={cn("absolute bottom-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2", isCurrentUser ? "left-0 border-card" : "right-0 border-card")} />}
       </div>
      )}
      <div className={cn("flex flex-col gap-1 w-full max-w-md lg:max-w-lg", isCurrentUser ? 'items-end' : 'items-start')}>
        {isFirstInGroup && (
          <div className="flex items-center gap-2">
            <span className="font-semibold text-sm">{author.name}</span>
            <span className="text-xs text-muted-foreground">{timestamp}</span>
          </div>
        )}
        <div
          className={cn(
            "p-3 rounded-lg shadow-md",
            isCurrentUser
              ? "bg-primary text-primary-foreground rounded-br-none"
              : "bg-card rounded-bl-none",
              !content && "p-1.5"
          )}
        >
          {content && <p className="text-sm" dangerouslySetInnerHTML={{__html: parseMarkdownToHTML(content)}}></p>}
          {renderAttachment()}
        </div>
      </div>
    </div>
  );
}
