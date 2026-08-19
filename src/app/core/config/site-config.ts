/**
 * ============================================================================
 * SITE CONFIG — this is the ONLY file you should need to edit.
 *
 * Replace every placeholder below with your real content: her name, photos,
 * timeline, reasons, messages, and your song. Nothing is hardcoded in any
 * component — they all read from this object.
 *
 * Photos: replace `src` with your own image paths (put files in
 *         src/assets/photos/ and reference them as 'assets/photos/xyz.jpg').
 * Audio:  replace `songSrc` with a path to your own MP3
 *         (e.g. put it in src/assets/audio/our-song.mp3).
 * ============================================================================
 */

export interface TimelineEntry {
  date: string;
  title: string;
  desc: string;
  photo?: string;
}

export interface GalleryPhoto {
  src: string;
  caption: string;
  date?: string;
}

export interface OpenWhenCard {
  label: string;
  message: string;
}

export interface SongConfig {
  title: string;
  artist: string;
  songSrc: string;
}

export interface SiteConfig {
  girlfriendName: string;
  birthdayDate: string; // YYYY-MM-DD
  navBrand: string;
  timeline: TimelineEntry[];
  gallery: GalleryPhoto[];
  openWhen: OpenWhenCard[];
  reasons: string[];
  song: SongConfig;
  surpriseMessage: string;
  finalMessage: string;
  finalPhoto: string;
}

export const SITE_CONFIG: SiteConfig = {
  girlfriendName: 'Love', // <-- replace with her name
  birthdayDate: '21-08-2026', // <-- replace with her real birthday
  navBrand: 'for you',

  timeline: [
    {
      date: 'The Beginning',
      title: 'The Day We Met',
      desc: 'Our first meet was in the Java Canteen. I was mostly quiet, just walking behind you, not really knowing what to say. Then I finally asked, Are you from Thoothukudi... You said Yes And I simply replied, I am from Tirunelveli.It was such a simple little moment, but somehow, it became the beginning of something I’ll always remember. And honestly, it all happened because of Krithika. So, thank you, Krithika, for bringing our paths together. ❤️',
      photo: ''
    },
    {
      date: 'Soon After',
      title: 'Our First Conversation',
      desc: "Our first real conversation happened over a phone call, and somehow, that one call lasted for more than 4 hours. You opened up and told me so many things about yourself, and I just kept listening, enjoying every little detail about you.Somewhere during that call, I realized something—I was starting to fall for you.❤️ It was one of the most beautiful phone calls I’ve ever had, not because of how long we talked, but because of how naturally everything felt between us.That was the moment I knew I really liked you.",
      photo: ''
    },
    {
      date: 'A Little While Later',
      title: 'Our First Special Memory',
      desc: 'I once asked you to come to Bangalore with me to visit Hari, but you couldn’t join the trip for some reason. Still, you came all the way from Potheri to AeroHub just to see me. ❤️That little effort meant more to me than you probably realized. It became our first special memory—simple, unexpected, but something ll always remember.And our Bangalore trip is still pending… 😂So this year, let’s finally complete it and make another beautiful memory together. ❤️',
      photo: ''
    },
    {
      date: 'Somewhere In Between',
      title: 'Our Favorite Moment',
      desc: "Our first date on February 1, 2026 —literally one of the most beautiful days of my life. ❤️ I felt so loved that day.We went to cafés, the beach, and shopping, all in one day. We talked, roamed around, laughed, and shared so many things—about you, about me, and about us. Coffee, pizza, and all those little moments made the day unforgettable. And a special thank you to Bharath for giving us his bike, because without that, our little adventure wouldnt have been the same. 😂❤️If I could replay one day over and over again,Iwould choose February 1, 2026. ❤️",
      photo: ''
    },
    {
      date: 'Today',
      title: 'Her Birthday',
      desc: 'And now, another year of you—and another year I feel lucky to celebrate you. ❤️More than anything, I just want you to stay happy, joyful, and surrounded by everything you love. You deserve all the beautiful things you wish for, every happiness you dream of, and a life filled with peace, love, and countless reasons to smile. No matter where life takes us, I’ll always be here wishing you first on your special day, hoping this year brings you everything your heart deserves.Happy Birthday to you. ❤️',
      photo: ''
    }
  ],

  // Replace src with your own photos. 6–10 works best.
  gallery: [
    { src: '../assets/photos/WhatsApp Image 2026-08-20 at 12.55.55 AM.jpeg', caption: 'My brownie 🤎', date: '' },
    { src: '../assets/photos/WhatsApp Image 2026-08-20 at 1.09.30 AM.jpeg', caption: 'My 50kg Tajmahal😚', date: '' },
    { src: '../assets/photos/WhatsApp Image 2026-08-20 at 1.09.31 AM.jpeg', caption: 'My sweetest story 🫶🏼', date: '' },
    { src: '../assets/photos/WhatsApp Image 2026-08-20 at 1.25.58 AM.jpeg', caption: 'My sunshine⛅', date: '' },
    { src: '../assets/photos/WhatsApp Image 2026-08-20 at 1.11.58 AM.jpeg', caption: 'My Little Universe 🌌', date: '' },
    { src: '../assets/photos/WhatsApp Image 2026-08-20 at 1.21.41 AM.jpeg', caption: 'My beautiful chaos🦋', date: '' },
    { src: '../assets/photos/WhatsApp Image 2026-08-20 at 1.19.31 AM.jpeg', caption: 'My Golden Hour ✨', date: '' },
    { src: '../assets/photos/WhatsApp Image 2026-08-20 at 1.09.31 AM (1).jpeg', caption:'My sunset🌥️', date: '' }
  ],

  openWhen: [
    { label: "Open when you're missing me ❤️", message: "if you are missing me, dont be sad. Im never too far from you, and you can always reach out whenever you need me. Until then, keep smiling, okay? You have me. 💙" },
    { label: "Open when you're having a bad day 🥺", message:'Today may not have been your day, but thats okay. Be gentle with yourself, smile a little, and remember—tomorrow is another chance to be happy.🫂' },
    { label: 'Open when you need a smile 😊', message: 'ust a little reminder: whatever happens, always find a reason to smile. Your smile is one of my favorite things. 💙' },
    { label: 'Open when you want to know how much I love you ❤️', message: 'You are the first person Ive ever loved this deeply. I’ve never felt this way about anyone before. You’ll always hold a special place in my heart. ❤️' },
    { label: "Open when you need to feel special 💌", message: 'you’re more special than you realize, and you’ll always have a little piece of my heart. ❤️' },
    { label: 'Open when you cant sleep 🫶', message: 'If you can’t sleep, just remember I’m here. You’re never alone, okay? Close your eyes, breathe, and let yourself rest. I’m just a message away. 🤍' },
    { label: 'Open when you’re overthinking 🥺', message: 'Hey, breathe… not every thought deserves your worry. Let your mind rest for a while. You’ve got this. 🦋🤍' },
    { label: 'Open on your birthday 🎂', message: 'Today is your day, so forget every worry and just enjoy being you. You deserve all the happiness, love, and little moments that make you smile. Happy Birthday, beautiful. 🎂💗✨' }
  ],

  reasons: [
    'Your smile makes my day better.',
    'You make ordinary moments special.',
    'I can always be myself around you.',
    'You listen like it actually matters — because it does, to you.',
    'You make me want to be a better person.',
    'The way you laugh at your own jokes before you finish them.',
    'You remember the little things I forget I even said.',
    'You make hard days feel lighter, just by being there.',
    "You believe in me even when I don't.",
    "Simply — because you're you."
  ],

  song: {
    title: 'Kadaipoma',
    artist: 'Sid Sriram,Leon James',
    songSrc: '..\\assets\\audio\\WhatsApp Audio 2026-08-20 at 2.34.55 AM.mpeg' // e.g. 'assets/audio/our-song.mp3'
  },

  surpriseMessage:
    'If I could wish for anything, it wouldn’t be something wrapped in a box—it’d be more time with you. More little moments, silly laughs, ordinary days, and beautiful memories. Just more of us, for a little longer… and then a little longer after that. 🎀💗',

  finalMessage:
    'Happy Birthday, my favorite person. ❤️If I could keep one thing from this year, it would be all the little moments I got to share with you—the laughs, the random conversations, the silly moments, and even the quiet ones. Somehow, they all became some of my favorite memories.You came into my life and became someone I love more deeply than I ever expected. I’ve never loved someone quite the way I love you, and I hope you always know how incredibly special you are to me.I don’t just want to remember the moments we’ve already had. I want more—more birthdays, more laughter, more late-night conversations, more little adventures, and countless ordinary days that somehow become special simply because they’re with you.Here’s to our second birthday, and to every beautiful memory still waiting for us. I’ll be there for as many of them as you’ll let me. Pinky promise. 🤞🏻💗Happy Birthday, beautiful. You’ll always have a very special piece of my heart. 🎂🌷',

  finalPhoto: '..\\assets\\photos\\WhatsApp Image 2026-08-20 at 2.46.49 AM.jpeg'
};
