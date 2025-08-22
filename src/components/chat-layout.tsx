
"use client";

import * as React from "react";
import Image from "next/image";
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarTrigger,
  SidebarInset,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarGroupAction,
} from "@/components/ui/sidebar";
import { channels as initialChannels, dms as initialDms, users } from "@/lib/data";
import type { Channel, Message, User } from "@/types";
import { MessageCircle, Hash, UserPlus } from "lucide-react";
import { ChatHeader } from "./chat-header";
import { MessageList } from "./message-list";
import { MessageInput } from "./message-input";
import { Avatar, AvatarImage, AvatarFallback } from "./ui/avatar";
import { AddFriendDialog } from "./add-friend-dialog";

export function ChatLayout() {
  const [channels, setChannels] = React.useState<Channel[]>(initialChannels);
  const [dms, setDms] = React.useState<Channel[]>(initialDms);
  const [selectedChannel, setSelectedChannel] = React.useState<Channel>(
    channels[0]
  );
  const [isAddFriendDialogOpen, setIsAddFriendDialogOpen] = React.useState(false);

  const currentUser = users[0];

  const handleSendMessage = (content: string) => {
    const newMessage: Message = {
      id: `msg-${Date.now()}`,
      channelId: selectedChannel.id,
      author: currentUser,
      content,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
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
    
    setSelectedChannel(prev => ({...prev!, messages: [...prev!.messages, newMessage]}));
  };
  
  const handleAddFriend = (user: User) => {
    const existingDm = dms.find(dm => dm.members?.some(member => member.id === user.id));
    if (existingDm) {
      setSelectedChannel(existingDm);
    } else {
      const newDm: Channel = {
        id: `dm-${Date.now()}`,
        name: user.name,
        type: 'dm',
        messages: [],
        members: [currentUser, user]
      };
      setDms(prevDms => [...prevDms, newDm]);
      setSelectedChannel(newDm);
    }
    setIsAddFriendDialogOpen(false);
  }

  const allChannels = [...channels, ...dms];
  const currentMessages = allChannels.find(ch => ch.id === selectedChannel.id)?.messages || [];

  return (
    <>
    <SidebarProvider defaultOpen>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2 p-2">
            <div className="flex items-center justify-center size-8 rounded-lg bg-primary text-primary-foreground">
              <MessageCircle className="size-5" />
            </div>
            <span className="text-lg font-semibold">Doodle</span>
          </div>
        </SidebarHeader>
        <SidebarContent className="p-0">
          <SidebarGroup>
            <SidebarGroupLabel>Channels</SidebarGroupLabel>
            <SidebarMenu>
              {channels.map((channel) => (
                <SidebarMenuItem key={channel.id}>
                  <SidebarMenuButton
                    onClick={() => setSelectedChannel(channel)}
                    isActive={selectedChannel?.id === channel.id}
                  >
                    <Hash className="size-4" />
                    <span>{channel.name}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
          <SidebarGroup>
            <SidebarGroupLabel>Direct Messages</SidebarGroupLabel>
            <SidebarGroupAction asChild>
                <button onClick={() => setIsAddFriendDialogOpen(true)}>
                    <UserPlus />
                </button>
            </SidebarGroupAction>
            <SidebarMenu>
              {dms.map((dm) => (
                <SidebarMenuItem key={dm.id}>
                  <SidebarMenuButton
                    onClick={() => setSelectedChannel(dm)}
                    isActive={selectedChannel?.id === dm.id}
                  >
                    <div className="relative">
                      <Avatar className="size-6">
                        <AvatarImage
                          src={`https://i.pravatar.cc/40?u=${dm.members?.[1].id}`}
                          alt={dm.members?.[1].name}
                          data-ai-hint="avatar"
                        />
                        <AvatarFallback>{dm.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                       {dm.members?.[1].online && <div className="absolute bottom-0 right-0 w-2 h-2 bg-green-500 rounded-full border-2 border-background" />}
                    </div>
                    <span>{dm.name}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset className="flex flex-col max-h-screen">
        {selectedChannel ? (
          <>
            <ChatHeader
              channelName={selectedChannel.name}
              memberCount={selectedChannel.members?.length || 0}
              channelType={selectedChannel.type}
            />
            <MessageList
              messages={currentMessages}
              currentUser={currentUser}
            />
            <MessageInput onSendMessage={handleSendMessage} />
          </>
        ) : (
          <div className="flex items-center justify-center h-full text-muted-foreground">
            Select a channel to start chatting
          </div>
        )}
      </SidebarInset>
    </SidebarProvider>
    <AddFriendDialog 
        open={isAddFriendDialogOpen} 
        onOpenChange={setIsAddFriendDialogOpen}
        currentUser={currentUser}
        onAddFriend={handleAddFriend}
        existingDms={dms}
    />
    </>
  );
}
