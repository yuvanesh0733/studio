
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
  id: string;
  name: string;
  type: 'channel' | 'dm';
  members?: User[];
  messages: Message[];
};

export type Post = {
  id: string;
  author: User;
  title: string;
  content: string;
  timestamp: string;
  likes: number;
  comments: number;
}
