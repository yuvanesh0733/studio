
"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { MainLayout } from '@/components/main-layout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { posts, users } from '@/lib/data';
import type { Post, Poll, PollOption } from '@/types';
import { PlusCircle, XCircle } from 'lucide-react';

export default function NewPostPage() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [showPoll, setShowPoll] = useState(false);
  const [pollQuestion, setPollQuestion] = useState('');
  const [pollOptions, setPollOptions] = useState<string[]>(['', '']);

  const handlePollOptionChange = (index: number, value: string) => {
    const newOptions = [...pollOptions];
    newOptions[index] = value;
    setPollOptions(newOptions);
  };

  const addPollOption = () => {
    if (pollOptions.length < 5) {
        setPollOptions([...pollOptions, '']);
    }
  };

  const removePollOption = (index: number) => {
    if (pollOptions.length > 2) {
        const newOptions = pollOptions.filter((_, i) => i !== index);
        setPollOptions(newOptions);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (title.trim() && content.trim()) {
      let pollData: Poll | undefined = undefined;
      if (showPoll && pollQuestion.trim() && pollOptions.every(o => o.trim())) {
        pollData = {
          question: pollQuestion.trim(),
          options: pollOptions.map((opt, index) => ({
            id: `opt-${index + 1}`,
            text: opt.trim(),
            votes: 0,
          })),
        };
      }

      const newPost: Post = {
        id: `post-${Date.now()}`,
        author: users[0], // Assume current user is Alice
        title: title.trim(),
        content: content.trim(),
        timestamp: 'Just now',
        likes: 0,
        comments: [],
        poll: pollData,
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

                {!showPoll ? (
                     <Button variant="outline" onClick={() => setShowPoll(true)}>Add Poll</Button>
                ) : (
                    <Card className="bg-muted/50 p-4">
                        <div className="space-y-4">
                            <h3 className="font-semibold">Create a Poll</h3>
                            <Input 
                                value={pollQuestion}
                                onChange={(e) => setPollQuestion(e.target.value)}
                                placeholder="Poll Question"
                            />
                            <div className="space-y-2">
                                {pollOptions.map((option, index) => (
                                    <div key={index} className="flex items-center gap-2">
                                        <Input 
                                            value={option}
                                            onChange={(e) => handlePollOptionChange(index, e.target.value)}
                                            placeholder={`Option ${index + 1}`}
                                        />
                                        <Button 
                                            type="button" 
                                            variant="ghost" 
                                            size="icon" 
                                            onClick={() => removePollOption(index)}
                                            disabled={pollOptions.length <= 2}
                                        >
                                            <XCircle className="size-5 text-muted-foreground" />
                                        </Button>
                                    </div>
                                ))}
                            </div>
                            <div className="flex justify-between items-center">
                                <Button 
                                    type="button" 
                                    variant="ghost" 
                                    onClick={addPollOption}
                                    disabled={pollOptions.length >= 5}
                                >
                                    <PlusCircle className="mr-2" /> Add Option
                                </Button>
                                <Button type="button" variant="link" onClick={() => setShowPoll(false)}>Remove Poll</Button>
                            </div>
                        </div>
                    </Card>
                )}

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
