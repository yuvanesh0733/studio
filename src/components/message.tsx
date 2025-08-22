
"use client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn, parseMarkdownToHTML } from "@/lib/utils";
import type { Message as MessageType } from "@/types";

type MessageProps = {
  message: MessageType;
  isCurrentUser: boolean;
  isFirstInGroup: boolean;
};

export function Message({ message, isCurrentUser, isFirstInGroup }: MessageProps) {
  const { author, content, timestamp } = message;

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
      <div className={cn("flex flex-col gap-1", isCurrentUser ? 'items-end' : 'items-start')}>
        {isFirstInGroup && (
          <div className="flex items-center gap-2">
            <span className="font-semibold text-sm">{author.name}</span>
            <span className="text-xs text-muted-foreground">{timestamp}</span>
          </div>
        )}
        <div
          className={cn(
            "p-3 rounded-lg max-w-md lg:max-w-lg shadow-md",
            isCurrentUser
              ? "bg-primary text-primary-foreground rounded-br-none"
              : "bg-card rounded-bl-none"
          )}
        >
          <p className="text-sm" dangerouslySetInnerHTML={{__html: parseMarkdownToHTML(content)}}></p>
        </div>
      </div>
    </div>
  );
}
