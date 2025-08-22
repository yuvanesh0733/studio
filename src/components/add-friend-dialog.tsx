
"use client";

import * as React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { users } from "@/lib/data";
import type { User, Channel } from "@/types";
import { UserPlus } from "lucide-react";

type AddFriendDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  currentUser: User;
  onAddFriend: (user: User) => void;
  existingDms: Channel[];
};

export function AddFriendDialog({
  open,
  onOpenChange,
  currentUser,
  onAddFriend,
  existingDms,
}: AddFriendDialogProps) {
  const [searchTerm, setSearchTerm] = React.useState("");

  const dmUserIds = new Set(existingDms.flatMap(dm => dm.members?.map(m => m.id) || []));

  const filteredUsers = users.filter(
    (user) =>
      user.id !== currentUser.id &&
      user.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add Friend</DialogTitle>
          <DialogDescription>
            You can search for users by their name.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <Input
            id="search"
            placeholder="Search for friends..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <ScrollArea className="h-64">
            <div className="space-y-4">
              {filteredUsers.map((user) => (
                <div key={user.id} className="flex items-center gap-4">
                  <Avatar>
                    <AvatarImage src={`https://i.pravatar.cc/40?u=${user.id}`} alt={user.name} data-ai-hint="avatar"/>
                    <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="font-semibold">{user.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {user.online ? "Online" : "Offline"}
                    </p>
                  </div>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => onAddFriend(user)}
                    disabled={dmUserIds.has(user.id)}
                  >
                    <UserPlus className="h-5 w-5" />
                  </Button>
                </div>
              ))}
            </div>
          </ScrollArea>
        </div>
      </DialogContent>
    </Dialog>
  );
}
