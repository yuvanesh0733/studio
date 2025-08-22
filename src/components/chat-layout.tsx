
"use client";

import * as React from "react";
import { allChannels as initialAllChannels, dms as initialDms, users, initialJoinedChannelIds } from "@/lib/data";
import type { Channel, Message, User, Attachment } from "@/types";
import { ChatHeader } from "./chat-header";
import { MessageList } from "./message-list";
import { MessageInput } from "./message-input";
import { MainLayout } from "./main-layout";
import { useParams } from 'next/navigation'


export function ChatLayout() {
  const [channels, setChannels] = React.useState<Channel[]>(initialAllChannels.filter(c => initialJoinedChannelIds.includes(c.id)));
  const [dms, setDms] = React.useState<Channel[]>(initialDms);
  const params = useParams();
  const channelId = params.channelId as string;

  const allUserChannels = [...channels, ...dms];
  const selectedChannel = allUserChannels.find(ch => ch.id === channelId);

  const currentUser = users[0];

  const handleSendMessage = (content: string, attachment?: Attachment) => {
    if (!selectedChannel) return;
    if (!content.trim() && !attachment) return;

    const newMessage: Message = {
      id: `msg-${Date.now()}`,
      channelId: selectedChannel.id,
      author: currentUser,
      content,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      attachment,
    };

    const updateChannelMessages = (channelList: Channel[]) =>
      channelList.map((ch) =>
        ch.id === selectedChannel.id
          ? { ...ch, messages: [...ch.messages, newMessage] }
          : ch
      );

    if (selectedChannel.type === 'channel') {
      setChannels(updateChannelMessages);
    } else {
      setDms(updateChannelMessages);
    }
  };
  
  return (
    <MainLayout>
        {selectedChannel ? (
          <>
            <ChatHeader
              channelName={selectedChannel.name}
              memberCount={selectedChannel.members?.length || 0}
              channelType={selectedChannel.type}
            />
            <MessageList
              messages={selectedChannel.messages}
              currentUser={currentUser}
            />
            <MessageInput onSendMessage={handleSendMessage} />
          </>
        ) : (
          <div className="flex items-center justify-center h-full text-muted-foreground">
            Select a channel to start chatting
          </div>
        )}
    </MainLayout>
  );
}
