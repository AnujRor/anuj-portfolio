export const PROFILE = {
  name: 'Anuj',
  fullName: 'Anuj Ror',
  title: 'Anuj | AI Entrepreneur',
  heroType: 'I am Anuj',
  headline: 'I build voice AI agents & smart AI tools',
  // Hero flip pad under the name: "I am a ___"
  roles: ['Voice AI Builder', 'AI Developer', 'Web Developer', 'AI Tool Maker'],
  dreamer: '19-year-old Self-taught AI Developer',
  from: 'from Kaithal, India',
  location: 'Kaithal, Haryana, India',
  photo: '/assets/anuj-ror-ai-developer-haryana.webp',
  aboutPhoto: '/assets/anuj-ror-profile-photo.webp',
  about: {
    paragraphs: [
      "I grew up in a small village in Kaithal, Haryana, where building artificial intelligence felt like a distant dream. I decided to learn it anyway.",
      "I'm a self-taught developer. Instead of a classroom, I learned from documentation, open-source code and a lot of late nights spent building, breaking and rebuilding projects.",
      "My main focus is real-time voice AI. My flagship project, AI Dost, is a voice companion that listens, understands and talks back naturally, built with LiveKit, Deepgram, OpenAI and ElevenLabs.",
      "I care about building technology that is genuinely useful: tools that save people time, solve real problems and feel human to use.",
    ],
    closing: "Have an idea? Let's build something useful together.",
    story: [
      "I didn't study AI in college. I learned it by building real projects, one problem at a time.",
      "Working solo means I handle every step myself: the idea, design, frontend, AI integration and deployment.",
      "My goal is simple: keep learning, keep shipping, and build AI products that make a real difference in people's lives.",
    ],
    timeline: [
      {
        year: '2024',
        title: 'Chose the self-taught path',
        text: 'Completed 10th grade and chose the self-taught path into technology.',
      },
      {
        year: '2025',
        title: 'Found my passion: voice AI',
        text: 'Started building with AI models and APIs, and found my passion for real-time voice AI.',
      },
      {
        year: '2026',
        title: 'Building five products',
        text: 'Building five products: AI Dost, Ozy Sneakers, IQ World, AI Caption Generator and Universal Downloader.',
      },
    ],
  },
  skills: [
    { name: 'OpenAI GPT', iconType: 'Bot', image: 'https://www.google.com/s2/favicons?domain=openai.com&sz=128' },
    { name: 'ElevenLabs', iconType: 'Volume2', image: 'https://www.google.com/s2/favicons?domain=elevenlabs.io&sz=128' },
    { name: 'Deepgram', iconType: 'Waveform', image: 'https://www.google.com/s2/favicons?domain=deepgram.com&sz=128' },
    { name: 'Cartesia AI', iconType: 'Heart', image: 'https://www.google.com/s2/favicons?domain=cartesia.ai&sz=128' },
    { name: 'LiveKit', iconType: 'Video', image: 'https://www.google.com/s2/favicons?domain=livekit.io&sz=128' },
    { name: 'React', iconType: 'Lightbulb', image: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/react/react-original.svg' },
    { name: 'JavaScript', iconType: 'Pencil', image: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/javascript/javascript-original.svg' },
    { name: 'Tailwind CSS', iconType: 'Pencil', image: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/tailwindcss/tailwindcss-original.svg' },
    { name: 'Supabase', iconType: 'Brain', image: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/supabase/supabase-original.svg' },
    { name: 'Git & GitHub', iconType: 'MessageCircle', image: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/github/github-original.svg' },
  ],
  stats: [
    { value: 5, suffix: '', label: 'Products in Development' },
    { value: 10, suffix: '+', label: 'AI & Dev Tools in My Stack' },
    { value: 1, suffix: '+', label: 'Year Building with AI' },
  ],
  vision: [
    "I don't just use AI.",
    'I build with it.',
    "I don't wait for permission.",
    'I learn by shipping.',
    "I don't chase hype.",
    'I solve real problems.',
  ],
}

export const PROJECTS = [
  {
    id: 1,
    title: 'AI Dost',
    description: "Your personal AI friend that talks and works with you like a real dost.",
    longDescription: `
AI Dost is more than an assistant — it's a friend who is always there for you.
It talks, listens, understands, and helps you with almost anything — just like a real friend.
Built with the latest AI voice and language models, it learns your preferences and behaves naturally.
Next, every model will be custom-trained to deliver ultra-realistic, empathetic interactions.`,
    // Real screenshots, same files the live site serves from Supabase storage
    mainImage: 'https://ibyllydtlizqujqlviru.supabase.co/storage/v1/object/public/media/projects/ai-dost-screenshot-vd0o.webp',
    images: ['https://ibyllydtlizqujqlviru.supabase.co/storage/v1/object/public/media/projects/ai-dost-screenshot-vd0o.webp', 'https://ibyllydtlizqujqlviru.supabase.co/storage/v1/object/public/media/projects/ai-dost-screenshot-6z8g.webp', 'https://ibyllydtlizqujqlviru.supabase.co/storage/v1/object/public/media/projects/ai-dost-screenshot-j3ca.webp'],
    tag: 'Flagship',
    tagColor: 'neon-blue',
    techStack: [
      'LiveKit (real-time audio/video)',
      'Deepgram (speech-to-text)',
      'OpenAI (NLP & reasoning)',
      'ElevenLabs (voice cloning)',
    ],
    features: [
      'Instant, emotion-aware voice chats',
      'Talks and works like a trusted real friend',
      'Adaptive emotional responses',
      'Multi-language support with natural accents',
      'Future: bespoke AI models for next-level realism',
    ],
    demoLink: '#',
  },
  {
    id: 2,
    title: 'Ozy Sneakers',
    description: 'AI-powered e-commerce store for sneaker lovers.',
    longDescription: `
Ozy Sneakers is a full e-commerce website built to make sneaker shopping effortless.
Browse the latest kicks, get AI-powered style suggestions, and complete secure one-click checkouts.
From hot drops to classic fits, Ozy Sneakers brings the sneaker culture to your doorstep.`,
    mainImage: 'https://ibyllydtlizqujqlviru.supabase.co/storage/v1/object/public/media/projects/ozy-sneakers-screenshot-gliw.webp',
    images: ['https://ibyllydtlizqujqlviru.supabase.co/storage/v1/object/public/media/projects/ozy-sneakers-screenshot-gliw.webp', 'https://ibyllydtlizqujqlviru.supabase.co/storage/v1/object/public/media/projects/ozy-sneakers-screenshot-6uqw.webp', 'https://ibyllydtlizqujqlviru.supabase.co/storage/v1/object/public/media/projects/ozy-sneakers-screenshot-77zs.webp', 'https://ibyllydtlizqujqlviru.supabase.co/storage/v1/object/public/media/projects/ozy-sneakers-screenshot-jnou.webp'],
    tag: 'E-Commerce',
    tagColor: 'purple-500',
    techStack: [
      'React & Tailwind (UI)',
      'Secure Payment Integration',
      'AI Product Recommendations',
      'Inventory & Order Management',
    ],
    features: [
      'Curated sneaker catalog with live inventory',
      'AI-powered style & size recommendations',
      'Secure, one-click checkout experience',
      'Real-time order tracking dashboard',
      'Responsive & mobile-first storefront',
    ],
    demoLink: '#',
  },
  {
    id: 3,
    title: 'IQ World',
    description: 'A brain game where you pick the right words to build sentences.',
    longDescription: `
IQ World challenges your brain: choose the correct words from a mix and arrange them into meaningful sentences.
Each level adds new puzzles, faster timers, and smarter scoring, keeping your mind sharp while you play.
Built with a custom game engine for smooth, addictive gameplay.`,
    mainImage: '/assets/iq-world-brain-game-anuj-ror-cover.webp',
    images: ['/assets/iq-world-brain-game-anuj-ror-screenshot-1.webp', '/assets/iq-world-brain-game-anuj-ror-screenshot-2.webp', '/assets/iq-world-brain-game-anuj-ror-screenshot-3.webp', '/assets/iq-world-brain-game-anuj-ror-screenshot-4.webp'],
    tag: 'Gaming',
    tagColor: 'green-500',
    techStack: [
      'Custom Game Engine',
      'Word & Sentence AI Models',
      'Multi-level Progression System',
      'React & Tailwind (UI)',
    ],
    features: [
      'Select correct words to form perfect sentences',
      'Unlimited levels with increasing difficulty',
      'Score, streaks & leaderboard tracking',
      'Multiple categories & languages',
      'Smooth, addictive brain-training gameplay',
    ],
    demoLink: '#',
  },
  {
    id: 4,
    title: 'AI Caption Generator',
    description: 'Automatically adds captions to any video using AI.',
    longDescription: `
AI Caption Generator transforms any video into a fully captioned masterpiece.
Upload any video and our AI instantly understands the speech, adds accurate subtitles, and styles them beautifully.
Perfect for reels, shorts, tutorials, and YouTube — captions in seconds, not hours.`,
    mainImage: '/assets/ai-video-caption-generator-anuj-ror-cover.webp',
    images: ['/assets/ai-video-caption-generator-anuj-ror-screenshot-1.webp', '/assets/ai-video-caption-generator-anuj-ror-screenshot-2.webp', '/assets/ai-video-caption-generator-anuj-ror-screenshot-3.webp', '/assets/ai-video-caption-generator-anuj-ror-screenshot-4.webp'],
    tag: 'Creativity',
    tagColor: 'orange-500',
    techStack: [
      'Deepgram (speech-to-text)',
      'OpenAI (translation & styling)',
      'FFmpeg (video rendering)',
      'React & Tailwind (UI)',
    ],
    features: [
      'Auto captions for any video in seconds',
      'Multi-language subtitle generation',
      'Custom styles, colors & fonts',
      'Burn-in or SRT subtitle export',
      'Batch processing for multiple videos',
    ],
    demoLink: '#',
  },
  {
    id: 5,
    title: 'Universal Downloader',
    description: 'One tool to download videos from almost any platform.',
    longDescription: `
Universal Downloader is the all-in-one video downloader — paste any link and grab your video instantly.
Supports hundreds of platforms with multiple quality options, from HD to audio-only.`
      .trim(),
    mainImage: '/assets/universal-video-downloader-anuj-ror-cover.webp',
    images: ['/assets/universal-video-downloader-anuj-ror-screenshot-1.webp', '/assets/universal-video-downloader-anuj-ror-screenshot-2.webp', '/assets/universal-video-downloader-anuj-ror-screenshot-3.webp', '/assets/universal-video-downloader-anuj-ror-screenshot-4.webp'],
    tag: 'Utility',
    tagColor: 'sky-500',
    techStack: [
      'Multi-platform Parsing Engine',
      'Adaptive Bitrate Streaming',
      'Audio & Video Extraction',
      'React & Tailwind (UI)',
    ],
    features: [
      'Paste any link to download instantly',
      'Supports hundreds of platforms',
      'Multiple quality options (HD to audio)',
      'Fast, batched parallel downloads',
      'Clean and simple interface',
    ],
    demoLink: '#',
  },
]
// Blog posts — edit, add or remove freely. `content` is a list of blocks:
// plain strings become paragraphs, { h: '...' } becomes a heading, { quote: '...' } a pull quote.
// SEO: `metaTitle` (Google title, ~50 chars; " | Anuj Ror" is added), `metaDescription` (~150 chars)
// and `tags` (keywords, also shown under the article). Empty = title / excerpt are used.
export const BLOG_POSTS = [
  {
    slug: 'from-harsola-to-ai',
    title: 'From Harsola to AI: How a Village Kid Started Building Intelligence',
    metaTitle: "Harsola to AI: A Self-Taught AI Developer's Story",
    metaDescription:
      'How Anuj Ror, a self-taught AI developer from Harsola village in Haryana, went from asking ChatGPT questions to building voice AI with no college or team.',
    tags: ['Anuj Ror', 'self-taught AI developer', 'AI developer Haryana', 'learn AI without college', 'AI journey', 'AI Dost'],
    excerpt: 'No college, no team, no funding. Just a laptop, a lot of curiosity and more failed attempts than I can count. This is how I got into AI.',
    date: '2026-09-10',
    readTime: '5 min read',
    category: 'Journey',
    cover: '/assets/anuj-ror-ai-developer-haryana.webp',
    content: [
      "If you drive through Harsola, you won't see anything that screams technology. It's a small village in Kaithal district, Haryana. Fields, tractors, and people who know everyone else's name. Nobody here talks about neural networks or voice models. When people talk about the future, they mostly talk about getting a good, safe job.",
      "That's where I grew up. And for a long time, I thought the people who build AI were a different kind of human. Smart kids from big cities, with big degrees, working in glass offices. Not someone like me.",
      "This post is about how that changed. It's not a success story yet. I'm still right in the middle of it. But I wanted to write down how it started, because a year ago I would have loved to read something like this.",
      { h: 'The kid who always asked why' },
      "I was never the topper in class. I was the one asking too many questions. Why does this work? Who made this? Could I make it too? Teachers didn't always like that. Honestly, neither did my friends.",
      "When I finished 10th in 2024, everyone around me had a clear plan: pick a stream, study hard, get a safe job. I understand why. Safety matters a lot when you come from a place where money is tight. But something in me didn't fit that plan. I wanted to make things, not just learn about them for an exam.",
      { h: '2025: the year curiosity turned into obsession' },
      "My real start was in 2025. I began playing around with AI tools, the same ones everybody was using. I'd ask ChatGPT random questions, try voice generators, and watch videos about what other people were building.",
      "At some point, just using these tools stopped being enough. I wanted to know what was happening behind the screen. How does a computer hear my voice and turn it into text? How does it decide what to say back? How does it make a voice that sounds like a real person?",
      "So I started digging. Documentation, YouTube tutorials, GitHub projects, forum threads at 2 AM. Most of it went straight over my head at first. I'd read a page three times and still not get it. But every few days one small thing would click, and that feeling was addictive.",
      { quote: "I didn't study AI in college. I learned it one error message at a time." },
      { h: 'What learning alone actually looks like' },
      "People sometimes imagine self-learning like a movie montage. It's not. It's mostly being stuck.",
      "A normal night looked like this: I'd find a tutorial, follow it step by step, and it would break on step four because something had changed since the video was made. Then I'd spend the next two hours searching the error, trying random fixes, and slowly figuring out what the code was really doing. By the time it finally worked, I had learned far more than the tutorial ever planned to teach me.",
      "There was nobody to ask. No senior, no teacher, no friend who codes. That was hard. But it forced me to get good at the one skill that matters most in tech: figuring things out on my own.",
      "I also had to get better at English along the way, because almost everything in tech is written in English. Reading documentation was slow in the beginning. It got easier with practice, like everything else.",
      { h: 'The first thing that actually worked' },
      "I still remember the first time I got a small voice demo running. I spoke into my mic, the text showed up on screen, a reply came back, and a voice read it out loud. It was slow. The voice sounded like a robot. It broke if I spoke too fast.",
      "But it worked. Something I had put together with my own hands was listening and talking back. I sat there testing it again and again, like a little kid with a new toy.",
      "That moment is where the idea for AI Dost came from. If I could make a computer talk, why not make it talk like a friend?",
      { h: "The doubts didn't go away" },
      "I'd be lying if I said I was confident the whole time. There were plenty of days when I thought: who am I kidding? Big companies with thousands of engineers are building this stuff. What can one guy from a village do?",
      "People around me didn't always get it either. From the outside it just looked like I was sitting on my laptop all day. It's not easy to explain real-time voice pipelines to someone who has never used ChatGPT.",
      "What kept me going was simple: I could see myself getting better. Things that took me a week in the beginning now took an afternoon. That progress was my proof, even when nobody else could see it.",
      { h: 'Where I am now' },
      "Today I'm working on five projects. AI Dost is the main one, a voice companion you can actually talk to. Alongside it I'm building Ozy Sneakers, IQ World, an AI Caption Generator and a Universal Downloader. Some are further along than others, and every one of them has taught me something different.",
      "I also built this website myself, including the admin panel I use to write these posts. Not too long ago, I didn't even know what HTML was.",
      { h: "If you're where I was" },
      "If you're reading this from a small town and thinking tech isn't for people like you, here's what I'd tell you.",
      "You don't need permission to start. The internet is the biggest free university in the world, and every tool I use is available to you too.",
      "You don't need to understand everything before you begin. Build something small and ugly. Then make it a little better. Then do it again.",
      "And you don't need to be the smartest person in the room. You just need to keep showing up, especially on the days when nothing works.",
      "I'll use this blog to share what I learn: the wins, the mistakes and the stuff nobody tells you. If that sounds useful, stick around.",
    ],
  },
  {
    slug: 'building-ai-dost',
    title: 'Building AI Dost: An AI That Talks Like a Real Friend',
    metaTitle: 'Building AI Dost: A Voice AI Friend to Talk To',
    metaDescription:
      'How Anuj Ror is building AI Dost, a real-time voice AI companion using speech-to-text, OpenAI, ElevenLabs and LiveKit, and what went wrong along the way.',
    tags: ['AI Dost', 'voice AI companion', 'AI friend app', 'real-time voice assistant', 'LiveKit', 'ElevenLabs', 'Anuj Ror'],
    excerpt: 'Why I wanted to build an AI that feels like a friend instead of a tool, how it works under the hood, and what I got wrong along the way.',
    date: '2026-08-22',
    readTime: '5 min read',
    category: 'Projects',
    cover: '/assets/building-ai-dost-anuj-ror-blog-cover.webp',
    content: [
      "Most AI assistants feel like customer care. Polite, helpful and a little bit cold. You ask, they answer, and that's the end of it.",
      "I wanted to build something different. Not a smarter search engine, but something closer to a friend. Something you could talk to in the evening after a long day, that would actually listen and reply like it cared about the conversation.",
      'That idea became AI Dost. "Dost" means friend in Hindi, and the name says exactly what I want it to be.',
      { h: 'Why a friend and not an assistant?' },
      "A lot of people don't have someone they can talk to about everything. Maybe they're shy, maybe they live far from family, or maybe they're going through something they can't explain to the people they know.",
      "I'm not saying an AI can replace real friends. It can't, and it shouldn't. But I do think it can be a comfortable place to think out loud, practise English, ask silly questions without being judged, or just feel a little less alone at 11 PM.",
      "That changes how you build it. An assistant needs to be correct. A friend also needs to be warm, patient and good at listening.",
      { h: 'Why voice first' },
      "Typing to an AI feels like using software. Talking to one feels like a conversation. There's a big emotional difference between the two.",
      "Voice is also more natural for a lot of people in India. Not everyone is comfortable typing long messages in English, but almost everyone can talk. So from day one, I decided AI Dost would be voice first.",
      "That decision made everything ten times harder. It was still the right call.",
      { h: 'How it works, in simple words' },
      "When you speak to AI Dost, a few things happen one after another, and all of them have to happen fast.",
      "First, your voice travels to the server in real time. For this I use LiveKit, which handles live audio the same way video-call apps do.",
      "Next, the audio gets turned into text. Deepgram does this part. It listens to the stream and gives me words while you're still speaking, instead of waiting for you to finish.",
      "Then the text goes to a language model from OpenAI. This is the brain. Along with your words, it gets instructions about who AI Dost is: how it talks, what tone it uses, and how it should respond when you sound upset.",
      "Finally, the reply is turned back into speech with ElevenLabs, and that audio is streamed back to you. I've also been testing Cartesia for this step, because it's very fast.",
      "On paper, that's four steps. In practice, the real work is making those four steps feel like one smooth conversation.",
      { quote: "The goal isn't to build a smarter chatbot. It's to build a better friend." },
      { h: 'The problems nobody warned me about' },
      "My first working version was honestly painful to use. You'd say something, then wait. And wait. By the time it replied, the moment was gone. Three seconds of silence feels like forever in a conversation.",
      "So I had to learn streaming properly. Instead of waiting for the full reply, AI Dost now starts speaking as soon as the first sentence is ready. That one change made it feel far more alive.",
      "The second big problem was interruptions. Real people cut each other off all the time. In my early version, if you started talking while AI Dost was speaking, it just kept going like it hadn't heard you. Now it stops and listens. That sounds simple, but it took a lot of trial and error to get right.",
      "The third problem was personality. Early on, the replies were long, formal and full of list-style answers. Nobody talks like that. I spent a lot of time rewriting the instructions so it keeps answers short, asks follow-up questions and sounds like a person instead of a textbook.",
      { h: 'Small details that make a big difference' },
      "Some of the changes that helped the most were tiny.",
      "Choosing the right voice mattered as much as choosing the right model. A slightly warmer voice made the whole thing feel friendlier, even with exactly the same words.",
      "Making it refer back to things you said earlier in the conversation, like your name or what you were worried about, made it feel like it was actually paying attention.",
      "And teaching it to say \"I'm not sure\" instead of making something up made it feel more honest. That's what you want from a friend.",
      { h: 'Where it is today' },
      "AI Dost is still in development. It works, and I keep testing and improving it, but it's not ready for everyone yet. Support for more languages and more natural accents is a big focus, because a friend should speak your language, not just English.",
      "Longer term, I want to fine-tune models specifically for this kind of conversation, instead of relying only on general-purpose ones.",
      { h: 'What building it taught me' },
      "Building AI Dost taught me more than any course could have. I learned about audio, networking, prompts, latency and a hundred other things I didn't even know existed.",
      "But the biggest lesson wasn't technical. People don't remember how clever your technology is. They remember how it made them feel. That's the bar I'm trying to reach.",
      "I'll keep sharing updates here as it gets better. And if you have ideas about what a good AI friend should be able to do, I'd love to hear them. You can reach me through the contact page.",
    ],
  },
  {
    slug: 'real-time-voice-ai-lessons',
    title: '5 Lessons From Building Real-Time Voice AI',
    metaTitle: '5 Lessons From Building Real-Time Voice AI Agents',
    metaDescription:
      'Latency, interruptions, silences and robotic voices: 5 practical lessons on building real-time voice AI agents that tutorials skip, from building AI Dost.',
    tags: ['real-time voice AI', 'voice AI latency', 'voice AI agents', 'conversational AI', 'speech-to-text', 'text-to-speech', 'AI Dost'],
    excerpt: 'Latency, interruptions, awkward silences and robotic voices. The hard parts of voice AI that tutorials skip, and how I deal with them now.',
    date: '2026-07-30',
    readTime: '5 min read',
    category: 'Tech',
    cover: '/assets/real-time-voice-ai-anuj-ror-blog-cover.webp',
    content: [
      "When I started building voice AI, I thought the hard part would be the AI itself. Picking the right model, writing the right prompt, that kind of thing.",
      "I was wrong. The model is maybe a third of the work. The rest is everything around it: timing, audio, interruptions, and a lot of small decisions that decide whether a conversation feels natural or awkward.",
      "Here are five lessons I learned the hard way while building AI Dost. If you're starting your own voice project, I hope this saves you a few weeks.",
      { h: '1. Speed matters more than smartness' },
      "In a text chat, nobody minds waiting two or three seconds for a reply. In a voice conversation, two seconds of silence feels broken. People start wondering if it heard them, or they start talking again, and then everything gets messy.",
      "My first version waited for each step to finish before starting the next one. First the full transcript, then the full reply, then the full audio. It added up to several seconds every single turn.",
      "The fix was streaming everything. The speech-to-text sends words while you're still talking. The language model starts writing its answer straight away. And as soon as the first sentence is ready, it goes to the voice engine, so the AI starts speaking while the rest of the answer is still being written.",
      "I'd honestly take a slightly less clever model that replies fast over a brilliant one that makes you wait. Speed is part of what makes it feel intelligent.",
      { quote: 'If the reply takes too long, the magic breaks. Fast and good beats perfect and slow.' },
      { h: '2. People interrupt, so your AI has to listen while it talks' },
      'Real conversations aren\'t polite turn-taking. People jump in with "wait, no" or "haan haan, I know" halfway through your sentence. If your voice AI keeps talking over them, it feels rude and robotic.',
      "So the system has to keep listening even while it's speaking. The moment it hears the user talking, it should stop its own audio, drop the rest of what it was going to say, and pay attention to what the person is saying now.",
      'The tricky part is not overreacting. A cough, a TV in the background or a quick "hmm" shouldn\'t stop the AI mid-sentence. Getting that balance right needs testing in real, noisy rooms, not just in a quiet setup with good headphones.',
      { h: '3. Knowing when someone has finished speaking is surprisingly hard' },
      'This one surprised me. How does the AI know you\'re done talking?',
      "If it waits too long after you stop, the conversation feels slow. If it jumps in too quickly, it cuts you off while you're just pausing to think. And people pause a lot, especially when they're speaking in their second language.",
      "There's no perfect setting. I tune the silence timing carefully and also look at the actual words, so a sentence that clearly isn't finished gets a little more time. It's still something I keep improving.",
      { h: '4. Write for the ear, not the eye' },
      'Language models love long answers with headings, bullet points and lists. On a screen that\'s fine. Read out loud, it\'s exhausting. Nobody wants to hear a voice say "point number one, colon".',
      "So a big part of my prompt is about how to talk, not just what to say. Keep it short. One idea at a time. Use simple, everyday words. Ask a question back instead of giving a lecture. Skip symbols, links and anything that only makes sense when you can see it.",
      "I often test replies by simply reading them out loud myself. If it sounds strange coming from my mouth, it'll sound strange coming from the AI too.",
      { h: '5. The voice carries the emotion' },
      "You can have perfect words and still sound cold. The same sentence can feel caring or robotic depending on the voice, the speed and even the tiny pauses.",
      "I spent a surprising amount of time just listening to different voices from ElevenLabs and Cartesia, comparing how the same reply felt. A warmer, slightly slower voice made AI Dost feel much more like a friend, even though nothing else had changed.",
      "Pronunciation matters too. Indian names, Hindi words mixed into English sentences, numbers and dates all need testing. One badly pronounced word is enough to break the feeling of talking to someone real.",
      { h: 'Bonus: ship early and test with real people' },
      "The easiest mistake is testing only by yourself. You know exactly how to talk to your own system, so of course it works for you.",
      "Other people speak faster, pause in odd places, use words you didn't expect and find problems you'd never find alone. Every one of those problems is a chance to make the product better.",
      "No voice AI is perfect in version one. Build something that works, put it in front of real people, notice where it feels awkward, and fix that. Then do it again.",
      { h: 'Wrapping up' },
      "Voice AI is one of the most exciting things I've worked on, and also one of the most frustrating. When it works, it genuinely feels like magic. When it doesn't, the reason is usually one of these five things.",
      "If you're building something similar and you're stuck on any of this, feel free to reach out. I'm still learning too, and I'm always happy to talk about it.",
    ],
  },
]

// "Websites for local businesses" section. No prices shown: every package is quoted on WhatsApp.
export const WEBSITE_OFFER = {
  freeSample: {
    title: 'See your website before you pay',
    text: "Send me your business name on WhatsApp. I'll design a free sample homepage for you. Only pay if you like it.",
    message: "Hi Anuj, I'd like a free sample homepage for my business. Business name: ",
  },
  packages: [
    {
      name: 'Starter',
      for: 'A simple one-page site to get you found on Google.',
      features: [
        '1-page website (about, services, gallery, contact)',
        'Mobile-friendly and fast',
        'WhatsApp & call buttons',
        'Google Maps location',
        'Live in 3–5 days',
      ],
    },
    {
      name: 'Business',
      for: 'A full website for a growing school, shop or clinic.',
      popular: true,
      features: [
        'Up to 5 pages',
        'Enquiry / admission form to your email',
        'Basic Google SEO setup',
        'Photo gallery & reviews section',
        'Live in 7 days',
      ],
    },
    {
      name: 'Pro',
      for: 'Update your own content, plus a smart AI helper.',
      features: [
        'Everything in Business',
        'Admin panel to edit text, photos & notices',
        'AI chat assistant that answers customer questions',
        'Blog / announcements page',
        '1 month of free changes',
      ],
    },
  ],
}

// Short, hand-written project copy, written from each repo's README. It is applied on top of
// whatever GitHub sync / admin saved (see projectFromRow), so the sync can't bring back the long
// README text. Every project gets the same shape: ~2 sentences, 4 features, 4 tools.
// Matched by GitHub repo name or title (lowercase). `hide: true` keeps a row off the site.
export const PROJECT_COPY = [
  {
    match: ['ai-dost', 'ai dost'],
    tag: 'Flagship',
    summary:
      'A Hindi AI friend you can chat with. It explains bills, notices and tough topics in simple words, helps you reply to messages, and is there for a heart-to-heart chat.',
    features: [
      'Replies in the language you write in',
      'Explains bills and notices simply',
      'Ask questions by sending a photo',
      'Voice input and read-aloud answers',
    ],
    techStack: ['React', 'TypeScript', 'Express', 'Groq AI'],
  },
  {
    match: ['myportfoliochatbot', 'portfolio chat bot'],
    tag: 'AI Chatbot',
    summary:
      'An AI assistant that answers questions about me: my story, projects, skills and how to reach me. It replies in English, Hindi or Hinglish and only uses verified info.',
    features: [
      'Answers in English, Hindi or Hinglish',
      'Only uses verified portfolio info',
      'One-tap suggested questions',
      'Chat history stays in your browser',
    ],
    techStack: ['React', 'TypeScript', 'Express', 'Groq AI'],
  },
  {
    match: ['shoeswebsite', 'ozy sneakers'],
    tag: 'E-Commerce',
    summary:
      'An online sneaker store where you can browse shoes by brand and category, open product pages and add them to a cart. A built-in AI assistant answers shoppers in Hinglish.',
    features: [
      'Search and filter by brand and category',
      'Product pages, gallery and cart',
      'AI shopping assistant chatbot',
      'Mobile-friendly storefront',
    ],
    techStack: ['React', 'TypeScript', 'Express', 'Groq AI'],
  },
  {
    match: ['iq-world', 'iq world'],
    tag: 'Game',
    summary:
      'A word puzzle game with 200 levels. You get jumbled letters and have to find the hidden word, with 3 lives and 3 hints in every level. Words get longer as you go.',
    features: [
      '200 levels with 3 to 6-letter words',
      '3 lives and 3 hints per level',
      'Colour clues for every guess',
      'Music, sound and vibration settings',
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
  },
  {
    match: ['caption-genrate-', 'ai caption generator'],
    tag: 'AI Tool',
    summary:
      'Upload a video and get animated captions automatically. Google Gemini writes down the speech word by word in Hindi, Hinglish, English and 25+ languages, then you style and export.',
    features: [
      'Auto captions in 25+ languages',
      'Karaoke, pop and bounce styles',
      'Edit caption text and timing',
      'Export as MP4 or SRT file',
    ],
    techStack: ['React', 'TypeScript', 'Google Gemini', 'FFmpeg'],
  },
  {
    match: ['video-downloder', 'universal downloader'],
    tag: 'Utility',
    summary:
      'Paste a video link from YouTube, Instagram or other sites and get a direct download link. It shows the title and thumbnail first and picks the best quality it can find.',
    features: [
      'Works with YouTube, Instagram and more',
      'Shows title and thumbnail first',
      'Picks the best quality automatically',
      'Backup option if a site blocks it',
    ],
    techStack: ['React', 'TypeScript', 'Express', 'yt-dlp'],
  },
  // GitHub profile README, not a project
  { match: ['anujror'], hide: true },
]
