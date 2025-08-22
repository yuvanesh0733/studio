
"use client";

import * as React from 'react';
import { MainLayout } from '@/components/main-layout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useToast } from '@/hooks/use-toast';
import { users } from '@/lib/data';
import type { User } from '@/types';

export default function SettingsPage() {
  const { toast } = useToast();
  // In a real app, you'd get the current user from your auth context
  const [currentUser, setCurrentUser] = React.useState<User | null>(null);
  const [name, setName] = React.useState('');
  const [avatarUrl, setAvatarUrl] = React.useState('');
  const [primaryColor, setPrimaryColor] = React.useState('');

  React.useEffect(() => {
     // This is a stand-in for fetching user data.
    const user = users[0];
    setCurrentUser(user);
    setName(user.name);
    
    // In a real app, avatar would be part of the user object.
    // For now, we'll manage it separately to demonstrate the feature.
    const storedAvatar = localStorage.getItem(`user-avatar-${user.id}`) || `https://i.pravatar.cc/150?u=${user.id}`;
    setAvatarUrl(storedAvatar);
    user.avatar = storedAvatar; // Update in-memory user object

    const storedColor = localStorage.getItem('theme-primary-color') || '240 60% 95%';
    setPrimaryColor(storedColor);
  }, []);

  const handleProfileSave = () => {
    if (!currentUser) return;
    
    // Update local state and data store
    users[0].name = name;
    users[0].avatar = avatarUrl;

    // Persist in localStorage for this demo
    localStorage.setItem(`user-avatar-${currentUser.id}`, avatarUrl);
    
    toast({
      title: "Profile Updated",
      description: "Your changes have been saved successfully.",
    });

    // Force a re-render of components that use this data by reloading
    window.location.reload();
  };

  const handleThemeSave = () => {
    document.documentElement.style.setProperty('--primary', primaryColor);
    localStorage.setItem('theme-primary-color', primaryColor);
     toast({
      title: "Theme Updated",
      description: "Your new color has been applied.",
    });
  };

  const handleThemeReset = () => {
    const defaultColor = '240 60% 95%';
    setPrimaryColor(defaultColor);
    document.documentElement.style.setProperty('--primary', defaultColor);
    localStorage.removeItem('theme-primary-color');
     toast({
      title: "Theme Reset",
      description: "The color has been reset to the default.",
    });
  }

  if (!currentUser) {
    return <MainLayout><div>Loading...</div></MainLayout>;
  }

  return (
    <MainLayout>
      <div className="flex-1 p-4 sm:p-6 lg:p-8">
        <div className="max-w-2xl mx-auto space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle>Profile Settings</CardTitle>
                    <CardDescription>Update your name and profile picture.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="flex items-center gap-4">
                        <Avatar className="h-16 w-16">
                            <AvatarImage src={avatarUrl} alt={name} data-ai-hint="avatar" />
                            <AvatarFallback>{name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="space-y-2 flex-1">
                            <Label htmlFor="avatar-url">Avatar URL</Label>
                            <Input 
                                id="avatar-url"
                                value={avatarUrl}
                                onChange={(e) => setAvatarUrl(e.target.value)}
                                placeholder="https://example.com/avatar.png"
                            />
                        </div>
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="username">Username</Label>
                        <Input 
                            id="username"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Your name"
                        />
                    </div>
                    <div className="flex justify-end">
                        <Button onClick={handleProfileSave}>Save Profile</Button>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Theme Settings</CardTitle>
                    <CardDescription>Customize the look and feel of your app.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="space-y-2">
                        <Label htmlFor="primary-color">Primary Color (HSL)</Label>
                        <p className="text-sm text-muted-foreground">
                            Enter a color in HSL format (e.g., 240 60% 95%).
                        </p>
                        <Input 
                            id="primary-color"
                            value={primaryColor}
                            onChange={(e) => setPrimaryColor(e.target.value)}
                            placeholder="e.g., 240 60% 95%"
                        />
                    </div>
                    <div className="flex justify-end gap-2">
                        <Button variant="ghost" onClick={handleThemeReset}>Reset</Button>
                        <Button onClick={handleThemeSave}>Save Theme</Button>
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>
    </MainLayout>
  );
}
