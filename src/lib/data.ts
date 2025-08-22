
import type { User, Channel, Message, Post, Comment } from '@/types';

export const users: User[] = [
  { id: 'user-1', name: 'Alice', avatar: '/avatars/01.png', online: true },
  { id: 'user-2', name: 'Bob', avatar: '/avatars/02.png', online: false },
  { id: 'user-3', name: 'Charlie', avatar: '/avatars/03.png', online: true },
  { id: 'user-4', name: 'David', avatar: '/avatars/04.png', online: true },
  { id: 'user-5', name: 'Eve', avatar: '/avatars/05.png', online: false },
  { id: 'user-6', name: 'Frank', avatar: '/avatars/06.png', online: true },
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
  { id: 'msg-9', channelId: 'ch-4', author: users[5], content: 'Just dropped some study notes for the upcoming mid-term in here!', timestamp: 'Yesterday' },
  { id: 'msg-10', channelId: 'ch-5', author: users[2], content: 'Anyone up for a game of chess?', timestamp: '3:00 PM' },
];

export const allChannels: Channel[] = [
  { id: 'ch-1', name: 'general', description: 'General announcements and discussions', type: 'channel', messages: messages.filter(m => m.channelId === 'ch-1'), members: [users[0], users[1], users[3]] },
  { id: 'ch-2', name: 'design', description: 'All things design, from mockups to final assets', type: 'channel', messages: messages.filter(m => m.channelId === 'ch-2'), members: [users[0], users[2], users[4]] },
  { id: 'ch-3', name: 'planning', description: 'Planning for upcoming events and projects', type: 'channel', messages: messages.filter(m => m.channelId === 'ch-3'), members: [users[1], users[3]] },
  { id: 'ch-4', name: 'study-group', description: 'Collaborate on assignments and study for exams', type: 'channel', messages: messages.filter(m => m.channelId === 'ch-4'), members: [users[5]]},
  { id: 'ch-5', name: 'random', description: 'For all your off-topic chatter', type: 'channel', messages: messages.filter(m => m.channelId === 'ch-5'), members: [users[2]] },
  { id: 'ch-6', name: 'project-apollo', description: 'Dedicated channel for Project Apollo', type: 'channel', messages: [], members: [] },
];

// Assuming the current user (Alice) has already joined these channels
export const initialJoinedChannelIds: string[] = ['ch-1', 'ch-2'];

// This is kept for the existing DM functionality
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
      poll: {
        question: 'What is your favorite coffee?',
        options: [
          { id: 'opt-1', text: 'Espresso', votes: 7 },
          { id: 'opt-2', text: 'Cold Brew', votes: 12 },
          { id: 'opt-3', text: 'Latte', votes: 21 },
        ],
      }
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
