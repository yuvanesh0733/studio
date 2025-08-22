
"use client";

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { allChannels as initialAllChannels, users, initialJoinedChannelIds as initialJoinedIds } from '@/lib/data';
import { MainLayout } from '@/components/main-layout';
import type { Channel } from '@/types';
import { Hash, Users } from 'lucide-react';

export default function ExplorePage() {
  const router = useRouter();
  const [allChannels, setAllChannels] = React.useState<Channel[]>(initialAllChannels);
  const [joinedChannelIds, setJoinedChannelIds] = React.useState<Set<string>>(new Set(initialJoinedIds));
  const currentUser = users[0];

  const handleJoinChannel = (channelId: string) => {
    // In a real app, this would be a database call.
    // For now, we update the local state.
    const updatedIds = new Set(joinedChannelIds).add(channelId);
    setJoinedChannelIds(updatedIds);

    // This is a stand-in for a global state update.
    // We update the constant directly for this demo.
    initialJoinedIds.push(channelId);

    // Also add the user to the channel's member list
    setAllChannels(prevChannels => 
      prevChannels.map(channel => 
        channel.id === channelId 
          ? { ...channel, members: [...(channel.members || []), currentUser] } 
          : channel
      )
    );
    
    // Redirect to the newly joined channel
    router.push(`/chat/${channelId}`);
  };

  const unjoinedChannels = allChannels.filter(channel => !joinedChannelIds.has(channel.id));

  return (
    <MainLayout>
      <div className="flex-1 p-4 sm:p-6 lg:p-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold">Explore Channels</h1>
          <p className="text-muted-foreground">Discover new communities to join.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {unjoinedChannels.map((channel) => (
            <Card key={channel.id}>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Hash className="size-6 text-primary" />
                  </div>
                  <div>
                    <CardTitle>{channel.name}</CardTitle>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                      <Users className="size-4" />
                      <span>{channel.members?.length || 0} members</span>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="mb-4 h-10">{channel.description}</CardDescription>
                <Button className="w-full" onClick={() => handleJoinChannel(channel.id)}>
                  Join Channel
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
        {unjoinedChannels.length === 0 && (
            <div className="text-center text-muted-foreground mt-16">
                <h2 className="text-xl font-semibold">All Channels Joined!</h2>
                <p>You've joined all the available public channels. Great job exploring!</p>
            </div>
        )}
      </div>
    </MainLayout>
  );
}
