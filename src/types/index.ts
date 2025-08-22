
export type User = {
  id: string;
  name: string;
  avatar: string;
  online: boolean;
};

export type Message = {
  id: string;
  channelId: string;
  author: User;
  content: string;
  timestamp: string;
  typing?: boolean;
};

export type Channel = {
  id:string;
  name: string;
  type: 'channel' | 'dm';
  members?: User[];
  messages: Message[];
};

export type Comment = {
  id: string;
  author: User;
  content: string;
  timestamp: string;
};

export type Post = {
  id: string;
  author: User;
  title: string;
  content: string;
  timestamp: string;
  likes: number;
  comments: Comment[];
}
