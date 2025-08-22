
"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { MainLayout } from '@/components/main-layout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { posts, users } from '@/lib/data';
import type { Post } from '@/types';

export default function NewPostPage() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (title.trim() && content.trim()) {
      const newPost: Post = {
        id: `post-${Date.now()}`,
        author: users[0], // Assume current user is Alice
        title: title.trim(),
        content: content.trim(),
        timestamp: 'Just now',
        likes: 0,
        comments: [],
      };

      // Add the new post to the beginning of the array
      posts.unshift(newPost);
      
      router.push('/home');
    }
  };

  return (
    <MainLayout>
      <div className="flex-1 p-4 sm:p-6 lg:p-8">
         <Card className="max-w-2xl mx-auto">
            <CardHeader>
                <CardTitle>Create a new post</CardTitle>
                <CardDescription>Share your thoughts with the community.</CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                    <label htmlFor="title">Title</label>
                    <Input
                    id="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="What's the title of your post?"
                    required
                    />
                </div>
                <div className="space-y-2">
                    <label htmlFor="content">Content</label>
                    <Textarea
                    id="content"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="What's on your mind?"
                    required
                    rows={8}
                    />
                </div>
                <div className="flex justify-end gap-2">
                    <Button type="button" variant="ghost" onClick={() => router.back()}>Cancel</Button>
                    <Button type="submit">Post</Button>
                </div>
                </form>
            </CardContent>
         </Card>
      </div>
    </MainLayout>
  );
}
