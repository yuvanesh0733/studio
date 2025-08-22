
"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { posts as initialPosts } from '@/lib/data';
import { Heart, MessageSquare, Plus } from 'lucide-react';
import { MainLayout } from '@/components/main-layout';
import type { Post } from '@/types';
import * as React from 'react';

export default function HomePage() {
  const [posts, setPosts] = React.useState<Post[]>(initialPosts);

  const handleLike = (postId: string) => {
    setPosts(posts.map(p => p.id === postId ? {...p, likes: p.likes + 1} : p));
  }

  return (
    <MainLayout>
      <div className="flex-1 p-4 sm:p-6 lg:p-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Home</h1>
          <Button asChild>
            <Link href="/home/new">
              <Plus className="mr-2" />
              Create Post
            </Link>
          </Button>
        </div>
        <div className="space-y-6">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} onLike={handleLike} />
          ))}
        </div>
      </div>
    </MainLayout>
  );
}

function PostCard({ post, onLike }: { post: Post, onLike: (postId: string) => void }) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarImage src={`https://i.pravatar.cc/40?u=${post.author.id}`} alt={post.author.name} data-ai-hint="avatar" />
            <AvatarFallback>{post.author.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <p className="font-semibold">{post.author.name}</p>
            <p className="text-sm text-muted-foreground">{post.timestamp}</p>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Link href={`/home/${post.id}`} className="block">
          <CardTitle className="text-xl mb-2 hover:underline">{post.title}</CardTitle>
          <p className="text-muted-foreground mb-4">
            {post.content}
          </p>
        </Link>
        <div className="flex items-center gap-4 text-muted-foreground">
          <Button variant="ghost" size="sm" className="flex items-center gap-1" onClick={() => onLike(post.id)}>
            <Heart className="size-4" />
            <span>{post.likes}</span>
          </Button>
          <Link href={`/home/${post.id}`}>
            <Button variant="ghost" size="sm" className="flex items-center gap-1">
              <MessageSquare className="size-4" />
              <span>{post.comments.length}</span>
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
