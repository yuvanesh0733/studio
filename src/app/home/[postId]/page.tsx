
"use client";

import * as React from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Textarea } from '@/components/ui/textarea';
import { posts as initialPosts, users } from '@/lib/data';
import { Heart, MessageSquare, ArrowLeft } from 'lucide-react';
import { MainLayout } from '@/components/main-layout';
import type { Post, Comment } from '@/types';

export default function PostPage() {
  const router = useRouter();
  const params = useParams();
  const { postId } = params;

  const [post, setPost] = React.useState<Post | null>(null);
  const [newComment, setNewComment] = React.useState('');

  React.useEffect(() => {
    const foundPost = initialPosts.find(p => p.id === postId);
    if (foundPost) {
        setPost(foundPost);
    }
  }, [postId]);

  const handleLike = () => {
    if (post) {
      setPost({ ...post, likes: post.likes + 1 });
    }
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (post && newComment.trim()) {
      const comment: Comment = {
        id: `comment-${Date.now()}`,
        author: users[0], // Assume current user is Alice
        content: newComment.trim(),
        timestamp: 'Just now',
      };
      setPost({ ...post, comments: [...post.comments, comment] });
      setNewComment('');
    }
  };

  if (!post) {
    return (
      <MainLayout>
        <div className="flex-1 p-8">
          <p>Post not found.</p>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="flex-1 p-4 sm:p-6 lg:p-8">
        <div className="max-w-3xl mx-auto">
          <Button variant="ghost" onClick={() => router.back()} className="mb-4">
            <ArrowLeft className="mr-2" />
            Back
          </Button>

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
              <CardTitle className="text-2xl mb-4">{post.title}</CardTitle>
              <p className="text-muted-foreground mb-6 whitespace-pre-wrap">
                {post.content}
              </p>
              <div className="flex items-center gap-4 text-muted-foreground border-t pt-4">
                <Button variant="ghost" size="sm" className="flex items-center gap-1" onClick={handleLike}>
                  <Heart className="size-4" />
                  <span>{post.likes}</span>
                </Button>
                <div className="flex items-center gap-1">
                  <MessageSquare className="size-4" />
                  <span>{post.comments.length}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="mt-8">
            <h2 className="text-xl font-bold mb-4">Comments</h2>
            <Card>
              <CardContent className="p-6">
                <form onSubmit={handleCommentSubmit} className="flex flex-col gap-4">
                  <Textarea
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="Add a comment..."
                    rows={3}
                  />
                  <div className="flex justify-end">
                    <Button type="submit" disabled={!newComment.trim()}>Post Comment</Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>

          <div className="mt-6 space-y-4">
            {post.comments.map((comment) => (
              <Card key={comment.id}>
                <CardContent className="p-4 flex gap-3">
                   <Avatar className="h-8 w-8">
                        <AvatarImage src={`https://i.pravatar.cc/40?u=${comment.author.id}`} alt={comment.author.name} data-ai-hint="avatar" />
                        <AvatarFallback>{comment.author.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <p className="font-semibold text-sm">{comment.author.name}</p>
                            <p className="text-xs text-muted-foreground">{comment.timestamp}</p>
                        </div>
                        <p className="text-sm text-muted-foreground">{comment.content}</p>
                    </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
