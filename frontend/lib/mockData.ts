// src/lib/mockData.ts

export interface Profile {
  id: string;
  name: string;
  photos: string[];
  verified: boolean;
  age?: number;
  pronouns?: string;
  bio?: string;
}

export interface Chat {
  userId: string;
  lastMessage: string;
  timestamp: string;
  unread: boolean;
}

export interface Message {
  id: string;
  senderId: string; // "me" or profile.id
  text: string;
  timestamp: string;
}

// === PROFILES ===
export const mockProfiles: Profile[] = [
  {
    id: "1",
    name: "Emma Johnson",
    photos: ["https://randomuser.me/api/portraits/women/1.jpg"],
    verified: true,
    age: 28,
    pronouns: "she/her",
    bio: "Love hiking, coffee, and deep conversations.",
  },
  {
    id: "2",
    name: "Michael Chen",
    photos: ["https://randomuser.me/api/portraits/men/2.jpg"],
    verified: false,
    age: 32,
    pronouns: "he/him",
    bio: "Software dev by day, guitarist by night.",
  },
  {
    id: "3",
    name: "Sofia Martinez",
    photos: ["https://randomuser.me/api/portraits/women/3.jpg"],
    verified: true,
    age: 26,
    pronouns: "she/her",
    bio: "Travel addict. Currently planning my next trip!",
  },
  {
    id: "4",
    name: "James Wilson",
    photos: ["https://randomuser.me/api/portraits/men/4.jpg"],
    verified: false,
    age: 30,
    pronouns: "he/him",
    bio: "Fitness coach. Let’s get moving!",
  },
];

// === CHAT LIST (for ChatListScreen) ===
export const mockChats: Chat[] = [
  {
    userId: "1",
    lastMessage: "Hey! How's it going?",
    timestamp: "2:41 PM",
    unread: true,
  },
  {
    userId: "2",
    lastMessage: "Let's catch up soon!",
    timestamp: "Yesterday",
    unread: false,
  },
  {
    userId: "3",
    lastMessage: "Thanks for the help!",
    timestamp: "Mon",
    unread: false,
  },
  {
    userId: "4",
    lastMessage: "Are you free this weekend?",
    timestamp: "Sun",
    unread: true,
  },
];

// === MESSAGES PER USER (for ChatScreen) ===
export const mockMessagesByUser: Record<string, Message[]> = {
  "1": [
    {
      id: "m1",
      senderId: "1",
      text: "Hey! How's it going?",
      timestamp: "2:30 PM",
    },
    {
      id: "m2",
      senderId: "me",
      text: "Pretty good! Just finished work.",
      timestamp: "2:32 PM",
    },
    {
      id: "m3",
      senderId: "1",
      text: "Nice! Any plans for the weekend?",
      timestamp: "2:33 PM",
    },
  ],
  "2": [
    {
      id: "m1",
      senderId: "2",
      text: "Hey, long time!",
      timestamp: "10:15 AM",
    },
    {
      id: "m2",
      senderId: "me",
      text: "I know! We should catch up soon.",
      timestamp: "10:20 AM",
    },
  ],
  "3": [
    {
      id: "m1",
      senderId: "3",
      text: "Thanks for the help with the app!",
      timestamp: "Mon",
    },
    {
      id: "m2",
      senderId: "me",
      text: "Anytime! Let me know if you need more.",
      timestamp: "Mon",
    },
  ],
  "4": [
    {
      id: "m1",
      senderId: "4",
      text: "Are you free this weekend?",
      timestamp: "Sun",
    },
    {
      id: "m2",
      senderId: "4",
      text: "I’m hosting a workout session!",
      timestamp: "Sun",
    },
    {
      id: "m3",
      senderId: "me",
      text: "Maybe! What time?",
      timestamp: "Sun",
    },
  ],
};

// === DEFAULT MESSAGES (fallback) ===
// === DEFAULT MESSAGES (extended) ===
export const mockMessages: Message[] = [
  {
    id: "m1",
    senderId: "1",
    text: "Hey! How's it going?",
    timestamp: "2:30 PM",
  },
  {
    id: "m2",
    senderId: "me",
    text: "Pretty good! Just finished work.",
    timestamp: "2:32 PM",
  },
  {
    id: "m3",
    senderId: "1",
    text: "Nice! How was your day?",
    timestamp: "2:33 PM",
  },
  {
    id: "m4",
    senderId: "me",
    text: "Busy but productive 😅. Finally got through all my tasks.",
    timestamp: "2:34 PM",
  },
  {
    id: "m5",
    senderId: "1",
    text: "That’s awesome. Any plans for tonight?",
    timestamp: "2:35 PM",
  },
  {
    id: "m6",
    senderId: "me",
    text: "Thinking about watching a movie or maybe just relaxing.",
    timestamp: "2:36 PM",
  },
  {
    id: "m7",
    senderId: "1",
    text: "Cool, what movie are you thinking?",
    timestamp: "2:37 PM",
  },
  {
    id: "m8",
    senderId: "me",
    text: "Maybe something light — like a comedy. Any recommendations?",
    timestamp: "2:38 PM",
  },
  {
    id: "m9",
    senderId: "1",
    text: "Try 'The Intern' if you haven’t seen it. It’s really good!",
    timestamp: "2:39 PM",
  },
  {
    id: "m10",
    senderId: "me",
    text: "Oh yeah, that’s with Anne Hathaway, right? I’ve been meaning to watch it.",
    timestamp: "2:40 PM",
  },
  {
    id: "m11",
    senderId: "1",
    text: "Exactly! It’s a feel-good movie, perfect for relaxing evenings 😄",
    timestamp: "2:42 PM",
  },
  {
    id: "m12",
    senderId: "me",
    text: "Sounds perfect. I’ll check it out tonight!",
    timestamp: "2:43 PM",
  },
  {
    id: "m13",
    senderId: "1",
    text: "Nice! Let me know how you like it.",
    timestamp: "2:44 PM",
  },
  
];
