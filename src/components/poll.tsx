
"use client";

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import type { Poll, PollOption } from '@/types';

type PollProps = {
  poll: Poll;
  onVote: (optionId: string) => void;
};

export function Poll({ poll, onVote }: PollProps) {
  const [votedOption, setVotedOption] = React.useState<string | null>(null);

  const totalVotes = React.useMemo(() => {
    return poll.options.reduce((acc, option) => acc + option.votes, 0);
  }, [poll]);

  const handleVote = (optionId: string) => {
    setVotedOption(optionId);
    onVote(optionId);
  };

  const getVotePercentage = (votes: number) => {
    if (totalVotes === 0) return 0;
    return (votes / totalVotes) * 100;
  };

  return (
    <Card className="mt-4">
      <CardContent className="p-4">
        <p className="font-semibold mb-4">{poll.question}</p>
        <div className="space-y-3">
          {poll.options.map((option) => {
            const percentage = getVotePercentage(option.votes);
            const isVoted = votedOption === option.id;

            return (
              <div key={option.id}>
                {votedOption ? (
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center text-sm">
                      <p className={cn("font-medium", isVoted && "text-primary")}>
                        {option.text}
                      </p>
                      <p className={cn("text-muted-foreground", isVoted && "text-primary/80")}>
                        {Math.round(percentage)}% ({option.votes})
                      </p>
                    </div>
                    <div className="relative h-6">
                        <Progress value={percentage} className={cn("h-6", isVoted ? "bg-primary/20 [&>div]:bg-primary" : "bg-accent/50 [&>div]:bg-accent-foreground/30")}/>
                    </div>
                  </div>
                ) : (
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() => handleVote(option.id)}
                  >
                    {option.text}
                  </Button>
                )}
              </div>
            );
          })}
           {votedOption && <p className="text-xs text-muted-foreground text-center pt-2">Total Votes: {totalVotes}</p>}
        </div>
      </CardContent>
    </Card>
  );
}
