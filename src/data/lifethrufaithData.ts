export const IMAGES = {
  // User-provided community & faith photography
  communityHands: '/assets/aistudio/image_4dc118c4.png',
  bibleStudy: '/assets/aistudio/image_71a9333c.png',
  goldenGroup: '/assets/aistudio/image_0f655530.png',
  beanbagCircle: '/assets/aistudio/image_7d303968.png',
  groupTalk: '/assets/aistudio/image_a0bc93e6.png',
  holdingHands: '/assets/aistudio/image_465bb499.png',
  warmHug: '/assets/aistudio/image_e20d6855.png',
  encouragement: '/assets/aistudio/image_64149bee.png',
  laughingCircle: '/assets/aistudio/image_a8d59420.png',
  churchWelcome: '/assets/aistudio/image_4132c563.png',
  womenEmbrace: '/assets/aistudio/image_ede511bf.png',
  heroBanner: '/assets/aistudio/image_945de5cb.png',
  // Existing studio portraits & sunlit room details
  hero: '/src/assets/images/hero_therapy_sanctuary_1798136020202.jpg',
  hana: '/src/assets/images/therapist_portrait_hana_1798136021078.jpg',
  graham: '/src/assets/images/therapist_portrait_graham_1798136022421.jpg',
  marisol: '/src/assets/images/therapist_portrait_marisol_1798136021571.jpg',
  room: '/src/assets/images/service_therapy_room_1798136023696.jpg',
  journal: '/src/assets/images/editorial_journal_calm_1798136022686.jpg',
} as const;

export type AccessMode = 'Online' | 'In person';

export interface Leader {
  id: string;
  name: string;
  role: string;
  focus: string;
  formats: AccessMode[];
  schedule: string;
  bio: string;
  quote?: string;
  ministryArea: string;
  image: string;
  objectPosition?: string;
  videoDuration: string;
}

export const LEADERS: Leader[] = [
  {
    id: 'michael-green',
    name: 'Pastor Michael Green',
    role: 'Lead Guide',
    focus: 'Connecting faith to everyday life and real struggles',
    formats: ['Online', 'In person'],
    schedule: 'Sun · 9:00 AM',
    bio: 'Leads LifeThruFaith’s mission with a passion for connecting faith to everyday life and real struggles. He creates grounded, honest conversations where seekers and lifelong believers alike feel welcome.',
    quote: 'You never have to pretend life is simple to bring honest questions into this room.',
    ministryArea: 'Sunday teaching, life guidance & pastoral care',
    image: IMAGES.graham,
    objectPosition: '50% 18%',
    videoDuration: '1:18',
  },
  {
    id: 'sarah-collins',
    name: 'Sarah Collins',
    role: 'Content Director',
    focus: 'Video series and monthly devotionals for real questions',
    formats: ['Online'],
    schedule: 'Weekly · Online',
    bio: 'Oversees video and devotional creation, ensuring every message resonates honestly with seekers, young adults, and families exploring how Bible-based wisdom speaks into modern decisions.',
    quote: 'Good devotionals slow down a busy morning and turn Scripture into quiet clarity.',
    ministryArea: 'Life Talks series, study materials & devotionals',
    image: IMAGES.hana,
    objectPosition: '50% 18%',
    videoDuration: '1:04',
  },
  {
    id: 'james-taylor',
    name: 'James Taylor',
    role: 'Community Outreach Lead',
    focus: 'Small groups, workshops & real-life faith discussions',
    formats: ['In person', 'Online'],
    schedule: 'Thu · 6:30 PM',
    bio: 'Builds connections with our audience and facilitates honest discussions around faith and purpose—both online and across local Faith Circles and community workshops.',
    quote: 'Real growth happens around a table when people listen before they answer.',
    ministryArea: 'Faith Circles, outreach & community partnerships',
    image: IMAGES.warmHug,
    objectPosition: '54% 18%',
    videoDuration: '0:58',
  },
  {
    id: 'jamie-lee',
    name: 'Jamie Lee',
    role: 'Community Guide',
    focus: 'First-visit welcome, families & personal group matching',
    formats: ['In person', 'Online'],
    schedule: 'Mon–Fri · Welcome Desk',
    bio: 'Jamie is the first warm voice you hear when visiting LifeThruFaith or planning your watch. She helps newcomers find the right Sunday gathering, kid-friendly resources, Faith Circle, or pastoral conversation without any pressure.',
    quote: 'We’re here to listen, share stories, and walk beside you, no pressure, just support.',
    ministryArea: 'New visitor welcome, families, Youth Q&A & prayer coordination',
    image: IMAGES.marisol,
    objectPosition: '50% 18%',
    videoDuration: '1:12',
  },
];

export interface GroupItem {
  id: string;
  index: string;
  title: string;
  shortLabel: string;
  prompt: string;
  audience: string;
  summary: string;
  when: string;
  image: string;
  objectPosition?: string;
}

export const GROUPS: GroupItem[] = [
  {
    id: 'children',
    index: '01',
    title: 'Children',
    shortLabel: 'Children',
    prompt: '“My kids need a warm place to grow in faith.”',
    audience: 'Kids up to 10',
    summary: 'Engaging stories and activities that connect faith to daily life for kids in a welcoming space.',
    when: 'Sundays, mornings',
    image: IMAGES.hero,
    objectPosition: '50% 44%',
  },
  {
    id: 'youth',
    index: '02',
    title: 'Youth',
    shortLabel: 'Youth',
    prompt: '“I’m looking for real friends and honest answers.”',
    audience: '11–17 years',
    summary: 'A safe place to explore faith, ask real questions, and build friendships grounded in Christian values.',
    when: 'Wednesdays at 6:30 PM',
    image: IMAGES.laughingCircle,
    objectPosition: '50% 25%',
  },
  {
    id: 'faith-circles',
    index: '03',
    title: 'Faith Circles',
    shortLabel: 'Faith Circles',
    prompt: '“I want weekly talks about everyday life and faith.”',
    audience: 'Adults',
    summary: 'Small groups meeting regularly to share stories, faith insights, and support each other through life’s challenges.',
    when: 'Weeknights across local areas',
    image: IMAGES.beanbagCircle,
    objectPosition: '50% 30%',
  },
  {
    id: 'seniors',
    index: '04',
    title: 'Seniors',
    shortLabel: 'Seniors',
    prompt: '“I’d love fellowship lunches and steady connection.”',
    audience: '60 and over',
    summary: 'Monthly lunches, outings, and rides to gatherings created for older adults seeking fellowship and faith connection.',
    when: 'Tuesdays at noon',
    image: IMAGES.warmHug,
    objectPosition: '50% 22%',
  },
  {
    id: 'weekly-devotionals',
    index: '05',
    title: 'Weekly Devotionals',
    shortLabel: 'Devotionals',
    prompt: '“I need quiet reflections for busy mornings.”',
    audience: 'All ages',
    summary: 'Accessible daily devotionals that help viewers reflect and apply faith to everyday questions.',
    when: '15 released monthly',
    image: IMAGES.journal,
    objectPosition: '50% 48%',
  },
  {
    id: 'live-qa',
    index: '06',
    title: 'Live Q&A & Workshops',
    shortLabel: 'Live Q&A',
    prompt: '“I have tough questions nobody seems to talk about.”',
    audience: 'Teens & adults',
    summary: 'Interactive video sessions and monthly meet-ups offering honest guidance on real-life struggles and faith.',
    when: 'Monthly schedule',
    image: IMAGES.communityHands,
    objectPosition: '42% 30%',
  },
];

export interface TalkVideo {
  id: string;
  series: string;
  duration: string;
  title: string;
  speaker: string;
  date: string;
  description: string;
  scriptureNote: string;
  image: string;
  objectPosition?: string;
}

export const TALKS: TalkVideo[] = [
  {
    id: 'faith-relationships',
    series: 'Series · Life Talks',
    duration: '32 min',
    title: 'Faith in Everyday Relationships',
    speaker: 'Maya Davis',
    date: 'Apr 20',
    description: 'An honest look at grace, boundaries, and patience inside friendships, marriage, and family life when conversations get difficult.',
    scriptureNote: 'Closed captions, podcast audio, and printable study guide included.',
    image: IMAGES.groupTalk,
    objectPosition: '50% 25%',
  },
  {
    id: 'everyday-faith',
    series: 'Series · Life Talks',
    duration: '28 min',
    title: 'Everyday faith',
    speaker: 'James Carter',
    date: 'Apr 13',
    description: 'How small, unhurried choices at work and home turn belief into quiet steadiness—even during exhausting weeks.',
    scriptureNote: 'Includes group discussion prompts for Faith Circles.',
    image: IMAGES.bibleStudy,
    objectPosition: '50% 30%',
  },
  {
    id: 'paths-journey',
    series: 'Series · Life Talks',
    duration: '30 min',
    title: 'Paths for your journey',
    speaker: 'Rachel Kim',
    date: 'Apr 6',
    description: 'Walking faithfully through seasons of doubt, transition, and big decisions without pretending to have every answer.',
    scriptureNote: 'Watch anytime online or listen on our weekly podcast feed.',
    image: IMAGES.churchWelcome,
    objectPosition: '50% 22%',
  },
];

export interface FourLight {
  id: string;
  code: string;
  label: string;
  headline: string;
  fullDesc: string;
  highlight: string;
  image: string;
  objectPosition?: string;
}

export const FOUR_LIGHTS: FourLight[] = [
  {
    id: 'question',
    code: '01',
    label: 'One question',
    headline: 'Bring your hope or doubt.',
    fullDesc: 'Many come with questions about faith, purpose, or life’s challenges. You don’t need all the answers to start your journey here—honest curiosity is always welcome.',
    highlight: 'Open to seekers & believers alike',
    image: IMAGES.journal,
    objectPosition: '50% 45%',
  },
  {
    id: 'beacon',
    code: '02',
    label: 'A beacon',
    headline: 'Held with care through stories.',
    fullDesc: 'Our community shares honest stories and Bible-based insights so everyone can find encouragement, practical clarity, and steady support along the way.',
    highlight: 'Real stories & Bible-based insights',
    image: IMAGES.womenEmbrace,
    objectPosition: '55% 24%',
  },
  {
    id: 'open-space',
    code: '03',
    label: 'An open space',
    headline: 'Join us anytime.',
    fullDesc: 'New videos and devotionals are available whenever you need them. Connect, reflect, and grow at your own pace with interactive content designed for everyday life.',
    highlight: '3 weekly video series · 15 devotionals/month',
    image: IMAGES.laughingCircle,
    objectPosition: '50% 25%',
  },
  {
    id: 'gathering',
    code: '04',
    label: 'A gathering',
    headline: 'Your place to belong.',
    fullDesc: 'Whether you’re brand new or exploring deeper, there’s a welcoming space here—online and at Maple Avenue—with people ready to walk beside you.',
    highlight: 'In-person gatherings & live streams',
    image: IMAGES.warmHug,
    objectPosition: '50% 20%',
  },
];

export const WEEKLY_GATHERINGS = [
  {
    number: '01',
    day: 'Sunday',
    time: '9:00 AM',
    title: 'Morning Reflection',
    body: 'Join us for uplifting stories and a short devotional. A calm start with coffee from 7:30 AM. Live stream available with closed captions.',
    tags: 'Family friendly · Live session',
    image: IMAGES.churchWelcome,
    objectPosition: '50% 24%',
  },
  {
    number: '02',
    day: 'Sunday',
    time: '7:00 PM',
    title: 'Community Discussion',
    body: 'Engage more deeply with discussion, music, and meet others sharing the journey afterward. Streams live and stays online all week.',
    tags: 'Family friendly · Accessible',
    image: IMAGES.communityHands,
    objectPosition: '42% 30%',
  },
  {
    number: '03',
    day: 'Thursday',
    time: '6:30 PM',
    title: 'Midweek Connect',
    body: 'Join us for a shared meal, brief teaching, and small group conversations focused on real-life faith applications.',
    tags: 'Shared meal · Childcare available',
    image: IMAGES.beanbagCircle,
    objectPosition: '50% 30%',
  },
];

export const EVENTS = [
  {
    day: '12',
    month: 'Jul · Friday',
    title: 'Faith & Family Night',
    detail: 'An evening of video screenings and discussions on faith’s role in family life. All ages welcome.',
    when: '7:00 PM',
    where: 'Online event',
  },
  {
    day: '19',
    month: 'Jul · Friday',
    title: 'Faith in Action',
    detail: 'Explore how Christian values shape our work lives with guided devotionals and group sharing.',
    when: '6:30 PM',
    where: 'Community Center',
  },
  {
    day: '25',
    month: 'Jul · Thursday',
    title: 'Purpose and Calling Study',
    detail: 'A Bible-based group study on finding your God-given purpose, with real stories and fellowship.',
    when: '7:00 PM',
    where: 'Room 202',
  },
  {
    day: '30',
    month: 'Jul · Tuesday',
    title: 'Youth Q&A Session',
    detail: 'Teens and young adults discuss life’s toughest questions with leaders from the faith community.',
    when: '5:00 PM',
    where: 'Youth Hall',
  },
];

export const GIVING_BREAKDOWN = [
  { label: 'Content creation & outreach', pct: 40, color: '#FF6B35' },
  { label: 'Community engagement', pct: 35, color: '#1F6FC5' },
  { label: 'Operations & technology', pct: 20, color: '#FFD36E' },
  { label: 'Reserves', pct: 5, color: '#1C1A45' },
];

export interface StoryItem {
  id: string;
  topic: string;
  meta: string;
  title: string;
  quote: string;
  author: string;
  role: string;
  image: string;
  body: string[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'rebecca-l',
    topic: 'Community',
    meta: 'Member since 2020',
    title: 'From hesitant visitor to leading a weekly devotional group',
    quote: 'I hesitated at first, unsure if this was for me. Now I lead a devotional group, sharing stories that help others navigate faith and life.',
    author: 'Rebecca L.',
    role: 'Devotional leader · member since 2020',
    image: IMAGES.womenEmbrace,
    body: [
      'I hesitated at first, unsure if a faith-based platform was really for me. I had questions I felt awkward asking out loud and assumed I needed to have everything figured out before joining.',
      'What surprised me about LifeThruFaith was the honesty. The videos never pretended life was tidy. Listening to real people wrestle openly with work stress, family changes, and doubt gave me room to breathe.',
      'Today I lead a small devotional group each week. Watching newcomers exhale when they realize they are welcome right where they are is one of the greatest joys of my week.',
    ],
  },
  {
    id: 'morgan-family',
    topic: 'Families',
    meta: 'Weekly viewers',
    title: 'Honest Sunday stories that brought our whole table closer',
    quote: 'Our family watches the videos together each week. The honest stories and Bible insights have brought us closer and sparked meaningful talks.',
    author: 'The Morgan family',
    role: 'Faith journey companions',
    image: IMAGES.bibleStudy,
    body: [
      'With busy school and work schedules, it was easy for our family to drift into separate screens all week. We started watching the Sunday Morning Reflection together over breakfast.',
      'The 45-minute rhythm works beautifully for both adults and teens. Every episode leaves us with one grounded question that keeps coming up around the dinner table days later.',
      'More than anything, it gave our kids a safe vocabulary for asking big questions about purpose, kindness, and faith without feeling lectured.',
    ],
  },
  {
    id: 'james-k',
    topic: 'New visitor',
    meta: 'Since 2023',
    title: 'Exploring doubts honestly, without judgment or rush',
    quote: 'I came with many doubts and questions. The team welcomed me without judgment, helping me explore faith at my own pace.',
    author: 'James K.',
    role: 'New visitor since 2023',
    image: IMAGES.holdingHands,
    body: [
      'When I first found LifeThruFaith, I had not stepped inside a church in over a decade. I had real doubts and did not want pressure to commit before I could think things through.',
      'Starting online made it simple to listen quietly. When I finally sent in a question for a Live Q&A session, the team answered thoughtfully and followed up like real friends.',
      'Taking things at my own pace changed everything. I now look forward to Thursday Midweek Connect every week.',
    ],
  },
];

export const FIRST_VISIT_INFO = [
  {
    label: 'Access',
    text: 'Easy parking on the side streets nearby. Public transport (bus routes 12 and 15) stops within a 5-minute walk.',
  },
  {
    label: 'How to engage',
    text: 'Come as you are. Casual, formal, or somewhere in between—we embrace every style.',
  },
  {
    label: 'Session length',
    text: 'About 45 minutes featuring videos, reflections, and community sharing. Join at your own pace.',
  },
  {
    label: 'For families',
    text: 'Content suitable for teens and adults alike. Families often watch together and discuss comfortably.',
  },
];

export const FAQS = [
  {
    q: 'What topics do you cover?',
    a: 'We welcome everyone, from curious seekers to those deepening their faith. Our content explores relationships, work, purpose, and everyday struggles—supporting teens, adults, families, and church groups alike.',
  },
  {
    q: 'How can families get involved?',
    a: 'We provide video series and devotionals exploring relationships, work, and purpose, all grounded in Bible-based insights and real stories. Kid-friendly content is also available during gatherings.',
  },
  {
    q: 'How do I watch the videos?',
    a: 'Videos are available anytime right here on our website. Browse series by topic, join our live Sunday and Thursday streams, or watch at your own pace whenever suits you best.',
  },
  {
    q: 'Is LifeThruFaith tied to a specific church?',
    a: 'No, we are an independent faith-based media platform. We offer honest guidance inspired by Christian values without church affiliation or obligations.',
  },
  {
    q: 'Can I get involved or ask personal questions?',
    a: 'Absolutely. Use our Prayer & Support form or Plan Your Watch section to reach out. Real people on our team reply promptly with thoughtful guidance.',
  },
  {
    q: 'What is your faith foundation?',
    a: 'We guide people of every background through life’s toughest questions using honest stories and Bible-based insights, connecting faith to everyday moments.',
  },
];

export const DEVOTIONALS: StoryItem[] = [
  {
    id: 'dev-morning-stillness',
    topic: 'Weekly Devotional',
    meta: '4 min read · Psalm 23:2–3',
    title: 'Quiet mornings before the noise starts',
    quote: 'A brief reflection on stepping away from urgency and letting peace set the tone for your day.',
    author: 'Sarah Collins',
    role: 'Content Director',
    image: IMAGES.journal,
    body: [
      'Most days begin at full speed—notifications, errands, and conversations demanding answers before your feet hit the floor. Quiet reflection is not about escaping real life; it is about entering it steadier.',
      'Psalm 23 speaks of quiet waters not as a distant vacation, but as a posture led right alongside everyday strain. Five unhurried minutes with one passage and one honest prayer can shift the rhythm of an entire morning.',
      'Try this today: Before opening messages, ask quietly, “What needs my care today, and what can I release until tomorrow?”',
    ],
  },
  {
    id: 'dev-grace-at-work',
    topic: 'Weekly Devotional',
    meta: '5 min read · Colossians 3:23',
    title: 'Carrying patience into ordinary work',
    quote: 'When deadlines pile up and energy runs thin, faith shows up in tone, honesty, and steady kindness.',
    author: 'Pastor Michael Green',
    role: 'Lead Guide',
    image: IMAGES.bibleStudy,
    body: [
      'It is easy to assume faith only belongs on Sunday mornings or in dramatic moments. Yet most of our lives unfold across emails, commutes, meetings, and dinner prep.',
      'Doing ordinary work with care means treating the people beside you as neighbors rather than obstacles. Honesty when you are stretched, patience when someone slips, and gratitude for small wins quietly reshape a workplace.',
      'Reflection prompt: Where can you bring calm clarity to one tense conversation this week?',
    ],
  },
  {
    id: 'dev-when-doubt-speaks',
    topic: 'Weekly Devotional',
    meta: '4 min read · Mark 9:24',
    title: 'When honest doubt feels loud',
    quote: 'Questions are not the opposite of faith—they are often the doorway to a deeper, truer trust.',
    author: 'James Taylor',
    role: 'Community Outreach Lead',
    image: IMAGES.holdingHands,
    body: [
      'Many people quietly worry that asking hard questions disqualifies them from belonging. Yet Scripture is filled with honest laments, wrestlings, and prayers spoken with trembling hands.',
      'In Mark 9, a father says simply: “I believe; help my unbelief.” That sentence was never turned away. It was met with compassion and real help.',
      'You are allowed to bring unfinished questions. Growth rarely happens in a single leap—it happens one honest conversation at a time.',
    ],
  },
];

export const LIVE_QA_TOPICS = [
  {
    id: 'qa-doubt',
    when: 'Next Live Session · First Tuesday',
    question: 'Does asking hard questions mean my faith is weak?',
    host: 'Pastor Michael Green & Jamie Lee',
    audience: 'Teens & Adults',
  },
  {
    id: 'qa-family',
    when: 'Community Workshop · Monthly',
    question: 'How do we keep peace when family conversations turn tense?',
    host: 'Sarah Collins & Maya Davis',
    audience: 'Families & Couples',
  },
  {
    id: 'qa-burnout',
    when: 'Youth & Young Adults Q&A',
    question: 'How do I discern purpose when I feel burnt out?',
    host: 'James Taylor & Rachel Kim',
    audience: '18–35 & Young Adults',
  },
];
