
"use client";

import * as React from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Message } from "./message";
import type { Message as MessageType, User } from "@/types";

type MessageListProps = {
  messages: MessageType[];
  currentUser: User;
};

export function MessageList({ messages, currentUser }: MessageListProps) {
  const scrollAreaRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [messages]);
  
  const [typingUser, setTypingUser] = React.useState<string | null>(null);

  React.useEffect(() => {
    let timeout: NodeJS.Timeout;
    if (messages.length > 0 && messages.length % 5 === 0) {
      const otherUsers = messages
        .map(m => m.author)
        .filter(u => u.id !== currentUser.id && u.online);
      
      if (otherUsers.length > 0) {
        const randomUser = otherUsers[Math.floor(Math.random() * otherUsers.length)];
        setTypingUser(randomUser.name);
        timeout = setTimeout(() => {
          setTypingUser(null);
        }, 3000);
      }
    }
    return () => clearTimeout(timeout);
  }, [messages, currentUser.id]);

  return (
    <div className="flex-1 overflow-hidden relative">
      <ScrollArea className="h-full" ref={scrollAreaRef}>
        <div className="p-4 space-y-4">
          {messages.map((message, index) => (
            <Message
              key={message.id}
              message={message}
              isCurrentUser={message.author.id === currentUser.id}
              isFirstInGroup={index === 0 || messages[index - 1].author.id !== message.author.id}
            />
          ))}
        </div>
      </ScrollArea>
       {typingUser && (
        <div className="absolute bottom-2 left-4 text-sm text-muted-foreground animate-pulse">
          {typingUser} is typing...
        </div>
      )}
    </div>
  );
}
