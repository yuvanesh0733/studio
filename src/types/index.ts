
export type User = {
  id: string;
  name: string;
  avatar: string;
  online: boolean;
};

export type Attachment = {
  name: string;
  type: 'image' | 'file';
  url: string;
  size: string;
};

export type Message = {
  id: string;
  channelId: string;
  author: User;
  content: string;
  timestamp: string;
  typing?: boolean;
  attachment?: Attachment;
};

export type Channel = {
  id:string;
  name: string;
  description?: string;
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

export type PollOption = {
  id: string;
  text: string;
  votes: number;
};

export type Poll = {
  question: string;
  options: PollOption[];
};

export type Post = {
  id: string;
  author: User;
  title: string;
  content: string;
  timestamp: string;
  likes: number;
  comments: Comment[];
  poll?: Poll;
}
