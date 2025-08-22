
"use client";

import * as React from "react";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarGroup,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarGroupAction,
  SidebarFooter,
  SidebarMenu,
} from "@/components/ui/sidebar";
import { allChannels as initialAllChannels, users, initialJoinedChannelIds } from "@/lib/data";
import type { Channel, User } from "@/types";
import { MessageCircle, Hash, UserPlus, Sun, Moon, Home as HomeIcon, Settings, Compass } from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "./ui/avatar";
import { AddFriendDialog } from "./add-friend-dialog";
import { Button } from "./ui/button";

export function MainLayout({ children }: { children: React.ReactNode }) {
  const [allChannels, setAllChannels] = React.useState<Channel[]>(initialAllChannels);
  const [joinedChannelIds, setJoinedChannelIds] = React.useState<Set<string>>(new Set(initialJoinedChannelIds));
  const [dms, setDms] = React.useState<Channel[]>([]);
  const [isAddFriendDialogOpen, setIsAddFriendDialogOpen] = React.useState(false);
  const [theme, setTheme] = React.useState('light');
  const [currentUser, setCurrentUser] = React.useState<User>(users[0]);
  const pathname = usePathname();
  
  const joinedChannels = allChannels.filter(ch => joinedChannelIds.has(ch.id));

  React.useEffect(() => {
    const fetchUserData = () => {
      // In a real app, this would be a proper user management system.
      // For this demo, we'll use localStorage to persist user details.
      const baseUser = users[0];
      const storedName = localStorage.getItem(`user-name-${baseUser.id}`) || baseUser.name;
      const storedAvatar = localStorage.getItem(`user-avatar-${baseUser.id}`) || baseUser.avatar;

      setCurrentUser({
        ...baseUser,
        name: storedName,
        avatar: storedAvatar,
      });
    };

    fetchUserData();
    
    // Listen for storage changes to update user info across tabs or from settings page
    window.addEventListener('storage', fetchUserData);
    
    // Theme setup
    const root = window.document.documentElement;
    const storedTheme = localStorage.getItem('theme') || 'light';
    setTheme(storedTheme);
    root.classList.toggle('dark', storedTheme === 'dark');

    const primaryColor = localStorage.getItem('theme-primary-color');
    if (primaryColor) {
        root.style.setProperty('--primary', primaryColor);
    }
    
    return () => {
      window.removeEventListener('storage', fetchUserData);
    }

  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.classList.toggle('dark', newTheme === 'dark');
  };
  
  const handleAddFriend = (user: User) => {
    const existingDm = dms.find(dm => dm.members?.some(member => member.id === user.id));
    if (!existingDm) {
      const newDm: Channel = {
        id: `dm-${Date.now()}`,
        name: user.name,
        type: 'dm',
        messages: [],
        members: [currentUser, user]
      };
      setDms(prevDms => [...prevDms, newDm]);
    }
    setIsAddFriendDialogOpen(false);
  }
  
  const isChatPage = pathname.startsWith('/chat');
  const isExplorePage = pathname.startsWith('/explore');

  return (
    <>
    <SidebarProvider defaultOpen>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2 p-2">
             <Link href="/home" className="flex items-center gap-2">
                <div className="flex items-center justify-center size-8 rounded-lg bg-primary text-primary-foreground">
                    <MessageCircle className="size-5" />
                </div>
                <span className="text-lg font-semibold">Doodle</span>
            </Link>
          </div>
        </SidebarHeader>
        <SidebarContent className="p-0">
          <SidebarGroup>
            <SidebarMenu>
                <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname.startsWith('/home')}>
                        <Link href="/home">
                            <HomeIcon className="size-4" />
                            <span>Home</span>
                        </Link>
                    </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={isChatPage}>
                        <Link href="/chat">
                             <MessageCircle className="size-4" />
                            <span>Chat</span>
                        </Link>
                    </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={isExplorePage}>
                        <Link href="/explore">
                            <Compass className="size-4" />
                            <span>Explore</span>
                        </Link>
                    </SidebarMenuButton>
                </SidebarMenuItem>
                 <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname.startsWith('/settings')}>
                        <Link href="/settings">
                             <Settings className="size-4" />
                            <span>Settings</span>
                        </Link>
                    </SidebarMenuButton>
                </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
           {isChatPage && (
            <>
                <SidebarGroup>
                    <SidebarGroupAction asChild>
                         <Link href="/explore">
                            <Compass />
                        </Link>
                    </SidebarGroupAction>
                    <SidebarMenu>
                    {joinedChannels.map((channel) => (
                        <SidebarMenuItem key={channel.id}>
                        <SidebarMenuButton asChild isActive={pathname === `/chat/${channel.id}`}>
                            <Link href={`/chat/${channel.id}`}>
                                <Hash className="size-4" />
                                <span>{channel.name}</span>
                            </Link>
                        </SidebarMenuButton>
                        </SidebarMenuItem>
                    ))}
                    </SidebarMenu>
                </SidebarGroup>
                <SidebarGroup>
                    <SidebarGroupAction asChild>
                        <button onClick={() => setIsAddFriendDialogOpen(true)}>
                            <UserPlus />
                        </button>
                    </SidebarGroupAction>
                    <SidebarMenu>
                    {dms.map((dm) => (
                        <SidebarMenuItem key={dm.id}>
                        <SidebarMenuButton asChild isActive={pathname === `/chat/${dm.id}`}>
                           <Link href={`/chat/${dm.id}`}>
                                <div className="relative">
                                <Avatar className="size-6">
                                    <AvatarImage
                                    src={dm.members?.[1].avatar}
                                    alt={dm.members?.[1].name}
                                    data-ai-hint="avatar"
                                    />
                                    <AvatarFallback>{dm.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                {dm.members?.[1].online && <div className="absolute bottom-0 right-0 w-2 h-2 bg-green-500 rounded-full border-2 border-background" />}
                                </div>
                                <span>{dm.name}</span>
                           </Link>
                        </SidebarMenuButton>
                        </SidebarMenuItem>
                    ))}
                    </SidebarMenu>
                </SidebarGroup>
            </>
           )}
        </SidebarContent>
        <SidebarFooter>
            <div className="flex items-center justify-between p-2">
                <div className="flex items-center gap-2">
                <Avatar className="size-8">
                    <AvatarImage src={currentUser.avatar} alt={currentUser.name} data-ai-hint="avatar"/>
                    <AvatarFallback>{currentUser.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <span className="font-semibold text-sm">{currentUser.name}</span>
                </div>
                <Button variant="ghost" size="icon" onClick={toggleTheme} className="text-muted-foreground hover:text-foreground">
                    <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                    <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                    <span className="sr-only">Toggle theme</span>
                </Button>
            </div>
        </SidebarFooter>
      </Sidebar>
      <main className="flex flex-col max-h-screen flex-1">
       {children}
      </main>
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
