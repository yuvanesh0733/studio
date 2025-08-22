
import type { User, Channel, Message, Post, Comment } from '@/types';

export const users: User[] = [
  { id: 'user-1', name: 'Alice', avatar: '/avatars/01.png', online: true },
  { id: 'user-2', name: 'Bob', avatar: '/avatars/02.png', online: false },
  { id: 'user-3', name: 'Charlie', avatar: '/avatars/03.png', online: true },
  { id: 'user-4', name: 'David', avatar: '/avatars/04.png', online: true },
  { id: 'user-5', name: 'Eve', avatar: '/avatars/05.png', online: false },
];

const messages: Message[] = [
  { id: 'msg-1', channelId: 'ch-1', author: users[0], content: 'Hey everyone, welcome to the general channel!', timestamp: '10:00 AM' },
  { id: 'msg-2', channelId: 'ch-1', author: users[1], content: 'Hi Alice! Glad to be here.', timestamp: '10:01 AM' },
  { id: 'msg-3', channelId: 'ch-2', author: users[2], content: 'Has anyone seen the latest design mockups?', timestamp: '11:30 AM' },
  { id: 'msg-4', channelId: 'ch-3', author: users[3], content: 'Planning a team event for next month. Any ideas?', timestamp: '12:00 PM' },
  { id: 'msg-5', channelId: 'dm-1', author: users[0], content: 'Hey Bob, do you have a minute to chat?', timestamp: '2:00 PM' },
  { id: 'msg-6', channelId: 'dm-1', author: users[1], content: 'Sure, what\'s up?', timestamp: '2:01 PM' },
  { id: 'msg-7', channelId: 'ch-1', author: users[3], content: 'This is an important announcement, we need to finalize the Q3 report by this Friday. Please submit your sections ASAP.', timestamp: '10:05 AM' },
  { id: 'msg-8', channelId: 'ch-2', author: users[4], content: 'I love the new color palette, it feels so fresh and modern!', timestamp: '11:35 AM' },
];

export const channels: Channel[] = [
  { id: 'ch-1', name: 'general', type: 'channel', messages: messages.filter(m => m.channelId === 'ch-1'), members: users },
  { id: 'ch-2', name: 'design', type: 'channel', messages: messages.filter(m => m.channelId === 'ch-2'), members: [users[0], users[2], users[4]] },
  { id: 'ch-3', name: 'planning', type: 'channel', messages: messages.filter(m => m.channelId === 'ch-3'), members: [users[1], users[3]] },
];

export const dms: Channel[] = [
  { id: 'dm-1', name: 'Bob', type: 'dm', messages: messages.filter(m => m.channelId === 'dm-1'), members: [users[0], users[1]] },
  { id: 'dm-2', name: 'Charlie', type: 'dm', messages: [], members: [users[0], users[2]] },
];

const comments: Comment[] = [
    { id: 'comment-1', author: users[2], content: 'Sounds delicious! I\'ll have to try it.', timestamp: '1 day ago' },
    { id: 'comment-2', author: users[4], content: 'I\'ve been there! Their cold brew is fantastic.', timestamp: '1 day ago' },
    { id: 'comment-3', author: users[0], content: 'Good luck with the new project!', timestamp: '20 hours ago' },
]

export let posts: Post[] = [
    {
      id: 'post-1',
      author: users[1],
      title: 'Just discovered an amazing new coffee shop downtown!',
      content: 'It\'s called "The Daily Grind" and their lattes are out of this world. Highly recommend checking it out if you\'re in the area. Plus, they have free wifi and a great atmosphere for getting work done.',
      timestamp: '2 days ago',
      likes: 15,
      comments: [comments[0], comments[1]],
    },
    {
      id: 'post-2',
      author: users[3],
      title: 'Excited to announce I\'m starting a new project!',
      content: 'I can\'t share too many details yet, but it involves machine learning and creative coding. I\'ll be posting updates here as I go. Wish me luck!',
      timestamp: '1 day ago',
      likes: 42,
      comments: [comments[2]],
    },
     {
      id: 'post-3',
      author: users[0],
      title: 'Tips for staying productive while working from home?',
      content: 'I\'m struggling to stay focused with all the distractions. What are your best tips and tricks for creating a productive work-from-home environment? Share your wisdom!',
      timestamp: '5 hours ago',
      likes: 28,
      comments: [],
    }
];
