export const SONG = {
  title: 'Sudhu Tomakei Bhalobese',
  artist: 'Nilanjan Ghosal',
  videoId: 'DAjj_vcWcbo',
  youtubeMusicUrl: 'https://music.youtube.com/watch?v=DAjj_vcWcbo',
  embedUrl: 'https://www.youtube.com/embed/DAjj_vcWcbo',
};

export const OPENING_CONTENT = {
  recipient: 'To my favourite human,\nMy Panmasala  ❤️',
  greeting: 'Hi professor,',
  subtext:
    'I made a little universe for you.\nCome, let me show you how beautiful my world became because of you.',
  buttonLabel: 'Open your little surprise ❤️',
  bengaliTag: 'আমাদের ছোট্ট পৃথিবী',
};

export const LOVE_LETTER = {
  heading: 'It all began with you...',
  bengaliAccent: 'শুরুর দিন',
  dateLabel: '09 JANUARY 2026',
  dateSubtitle: 'The day our little forever began.',
  paragraphs: [
    "If someone had told me that one ordinary day could change my entire world, I probably wouldn't have believed them.",
    'But then came 9th January 2026.',
    'And somehow, my world became brighter, warmer and happier because you walked into it.',
    'You became my sunshine, my happiness, my favourite person and my safest little corner of the world.',
    'You brought colours into ordinary days and made little moments feel extraordinary.',
    "I don't know how I got so lucky, but I know one thing:",
    'I love you so much, Arpan.',
    'And I cannot wait to see where our story takes us.',
  ],
  signatureLine1: 'Forever yours,',
  signatureLine2: 'Sanskriti ❤️',
};

export interface ChapterMeta {
  id: string;
  number: string;
  title: string;
  bengali: string;
  subtitle: string;
  folderLabel: string;
  theme: 'silly' | 'couple' | 'trip' | 'first-meet' | 'first-pujo' | 'special';
  accentBg: string;
  tapeClass: string;
}

export const MEMORY_CHAPTERS: ChapterMeta[] = [
  {
    id: 'first-meet',
    number: '01',
    title: 'প্রথম দেখা',
    bengali: 'Where It All Began',
    subtitle: 'One meeting. One beginning. So many beautiful tomorrows.',
    folderLabel: 'our1stmeet',
    theme: 'first-meet',
    accentBg: 'from-[#F3AD75]/35 via-[#FFF8ED] to-[#FFE8A3]/45',
    tapeClass: 'washi-tape',
  },
  {
    id: 'trip',
    number: '02',
    title: 'পথচলা',
    bengali: 'Adventures Together',
    subtitle: "Every journey becomes beautiful when you're beside me.",
    folderLabel: 'our trip',
    theme: 'trip',
    accentBg: 'from-[#A8B59A]/30 via-[#FFF8ED] to-[#FFE8A3]/45',
    tapeClass: 'washi-tape-sage',
  },
  {
    id: 'couple',
    number: '03',
    title: 'তুমি আমার প্রিয়',
    bengali: 'My Favourite Person',
    subtitle: "Out of all the beautiful things in this world, you're still my favourite.",
    folderLabel: 'favourite couple pictures',
    theme: 'couple',
    accentBg: 'from-[#F8DDE1]/65 via-[#FFF8ED] to-[#D99AA7]/25',
    tapeClass: 'washi-tape-rose',
  },
  {
    id: 'silly',
    number: '04',
    title: 'পাগলামি',
    bengali: 'Our Silly Little World',
    subtitle: 'Because being silly with you is one of my favourite things.',
    folderLabel: 'cute and silly moments',
    theme: 'silly',
    accentBg: 'from-[#FFE8A3]/55 via-[#FFF8ED] to-[#F8DDE1]/45',
    tapeClass: 'washi-tape',
  },
  {
    id: 'first-pujo',
    number: '05',
    title: 'Our First Pujo',
    bengali: 'প্রথম পুজো',
    subtitle: 'A little Durga Pujo magic, a little Bengali nostalgia, and a lot of us.',
    folderLabel: 'our1stpujo',
    theme: 'first-pujo',
    accentBg: 'from-[#FFE8A3]/60 via-[#FFF8ED] to-[#C9785D]/25',
    tapeClass: 'washi-tape-rose',
  },
  {
    id: 'special',
    number: '06',
    title: 'Little Pieces of Forever',
    bengali: 'অমলিন স্মৃতি',
    subtitle: 'Some moments are too precious to be called ordinary.',
    folderLabel: 'Special memories',
    theme: 'special',
    accentBg: 'from-[#D99AA7]/32 via-[#FFF8ED] to-[#F3AD75]/30',
    tapeClass: 'washi-tape-sage',
  },
];

export interface BucketItem {
  id: string;
  emoji: string;
  title: string;
  description: string;
  caption: string;
  bgClass: string;
  borderClass: string;
  illustration:
    | 'mountain'
    | 'phd'
    | 'music'
    | 'puppy'
    | 'biryani'
    | 'evening'
    | 'fifa'
    | 'lifetime';
}

export const BUCKET_LIST = {
  heading: 'All the little dreams I want to live with you...',
  bengali: 'আমাদের স্বপ্নগুলো',
  items: [
    {
      id: 'mountain',
      emoji: '🏔️',
      title: 'THE MOUNTAIN DREAM',
      description:
        'One day, I want us to sit somewhere high in the mountains, watch the sunset, taste wine together and forget about everything else for a little while.',
      caption: 'golden hour, just us two',
      bgClass: 'bg-gradient-to-br from-[#FFF1DC] to-[#F3AD75]/30',
      borderClass: 'border-[#F3AD75]/45',
      illustration: 'mountain',
    },
    {
      id: 'phd',
      emoji: '🎓',
      title: 'YOUR PHD DREAM',
      description:
        'I want to see you complete your PhD. I want to celebrate your achievements, witness your hard work paying off and be the person cheering the loudest for you.',
      caption: 'so proud of you, professor',
      bgClass: 'bg-gradient-to-br from-[#FFF8ED] to-[#FFE8A3]/45',
      borderClass: 'border-[#C9785D]/35',
      illustration: 'phd',
    },
    {
      id: 'music',
      emoji: '🎶',
      title: 'OUR BENGALI MUSIC NIGHTS',
      description:
        'Chandrabindoo playing, Nilanjan Ghosal singing, and us enjoying the little moments.',
      caption: 'ganer ashor & warm smiles',
      bgClass: 'bg-gradient-to-br from-[#FDF1F3] to-[#F8DDE1]/70',
      borderClass: 'border-[#D99AA7]/50',
      illustration: 'music',
    },
    {
      id: 'puppy',
      emoji: '🐶',
      title: 'OUR LITTLE FURRY FRIEND',
      description:
        'Spend time with adorable puppies and maybe someday have a little furry family member.',
      caption: 'tiny paws, huge love',
      bgClass: 'bg-gradient-to-br from-[#F4F7EF] to-[#A8B59A]/35',
      borderClass: 'border-[#A8B59A]/55',
      illustration: 'puppy',
    },
    {
      id: 'biryani',
      emoji: '🍛',
      title: 'BIRYANI DATES',
      description: 'Because no love story is complete without biryani dates!',
      caption: 'extra aloo, always!',
      bgClass: 'bg-gradient-to-br from-[#FFF5DF] to-[#F3AD75]/35',
      borderClass: 'border-[#C9785D]/40',
      illustration: 'biryani',
    },
    {
      id: 'evening',
      emoji: '🕯️',
      title: 'COSY EVENINGS',
      description:
        'Candles, the beautiful fragrance of dhup, soft music and you beside me.',
      caption: 'soft light & quiet hearts',
      bgClass: 'bg-gradient-to-br from-[#FFF3EA] to-[#FFE8A3]/40',
      borderClass: 'border-[#F3AD75]/45',
      illustration: 'evening',
    },
    {
      id: 'fifa',
      emoji: '🎮',
      title: 'FIFA BATTLES',
      description:
        'Play FIFA on PS5, compete, tease each other and never agree on who is the better player.',
      caption: 'friendly rematches forever',
      bgClass: 'bg-gradient-to-br from-[#F6F4EC] to-[#D99AA7]/32',
      borderClass: 'border-[#713D4B]/28',
      illustration: 'fifa',
    },
    {
      id: 'lifetime',
      emoji: '❤️',
      title: 'A LIFETIME OF LITTLE THINGS',
      description:
        'Travel together, laugh together, grow together and make ordinary days unforgettable.',
      caption: 'every ordinary day with you',
      bgClass: 'bg-gradient-to-br from-[#FBEAEC] to-[#FFE8A3]/40',
      borderClass: 'border-[#D99AA7]/55',
      illustration: 'lifetime',
    },
  ] as BucketItem[],
};

export const PROMISES = {
  heading: 'Little promises, from my heart to yours.',
  bengali: 'কথা দিলাম',
  items: [
    "I promise to be there whenever you need me, even in those moments when you don't realise you need someone.",
    'I promise to celebrate your smallest victories and stand beside you through your hardest days.',
    'I promise to support your dreams, your ambitions and your PhD journey.',
    'I promise to be your cheerleader, your listener and your safe place.',
    'I promise to keep finding reasons to make you smile.',
    'I promise to make ordinary days feel special.',
  ],
  closingLines: [
    'I cannot promise that every day will be perfect.',
    "But I can promise that you won't have to face every imperfect day alone.",
  ],
};

export const PROPOSAL = {
  stanzas: [
    'One day...',
    'I want us to be somewhere in the mountains.',
    'A beautiful sunset.',
    'A little wine.',
    'Our favourite songs playing.',
    'You beside me.',
    'And absolutely nowhere else we need to be.',
  ],
  bridge: [
    "I don't just want to make memories with you.",
    'I want to make a whole lifetime of them.',
  ],
  question: 'Arpan, will you grow old with me? ❤️',
  buttonYes: 'YES, A THOUSAND TIMES YES! ❤️',
  buttonObviously: 'OBVIOUSLY, SILLY! 🥹',
  celebration: 'YAY! I get to keep annoying you forever! ❤️',
};

export const NEW_YEAR_FINALE = {
  bengali: 'Happy New Year, 2027',
  heading: "Here's to our next chapter...",
  paragraphs: [
    'Thank you for making my life full of sunshine, love and happiness.',
    'Thank you for being you.',
    'Thank you for every smile, every laugh, every little memory and every beautiful moment.',
    'May you achieve every dream you are working so hard for.',
    'May your PhD journey bring you everything you hope for.',
    'May we explore more mountains, listen to more songs, eat more biryani, meet more puppies and create a million more memories.',
    "I don't know what every tomorrow will look like.",
    'But I know I want to discover it with you.',
  ],
  headline: 'HAPPY NEW YEAR 2027, MY SUNSHINE! ❤️',
  closing: "Here's to more love, more laughter, more adventures and a lifetime of us.",
  signatureLine1: 'With all my love,',
  signatureLine2: 'Sanskriti ❤️',
  footer: 'Started on 09.01.2026. Still writing our story...',
};
