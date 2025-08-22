
"use client";

import { SidebarTrigger } from "@/components/ui/sidebar";
import { Hash, User } from "lucide-react";

type ChatHeaderProps = {
  channelName: string;
  memberCount: number;
  channelType: 'channel' | 'dm';
};

export function ChatHeader({ channelName, memberCount, channelType }: ChatHeaderProps) {
  return (
    <div className="flex items-center h-14 px-4 border-b shrink-0">
      <SidebarTrigger className="md:hidden mr-2" />
      <div className="flex items-center gap-2">
        {channelType === 'channel' ? <Hash className="size-5 text-muted-foreground" /> : <User className="size-5 text-muted-foreground" />}
        <h2 className="text-lg font-semibold">{channelName}</h2>
      </div>
      <div className="ml-auto flex items-center gap-2 text-sm text-muted-foreground">
        <User className="size-4" />
        <span>{memberCount}</span>
      </div>
    </div>
  );
}
