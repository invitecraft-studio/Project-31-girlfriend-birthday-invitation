// ✏️ Names, texts and image numbers live here. Images: public/images/imgNN.webp
export const img = (n) => `/images/img${String(n).padStart(2, '0')}.webp`

export const CONFIG = {
  her: 'Jaanu',
  him: 'Anand',
  credit: 'Made with love by InviteCraft', // '' hides it

  report: [
    { sub: 'Smiling (the one that melts me)', grade: 'A+' },
    { sub: 'Making ordinary days special', grade: 'A+' },
    { sub: 'Patience with me', grade: 'A+' },
    { sub: 'Stealing my snacks', grade: '100%' },
    { sub: 'Being my best friend', grade: 'A+' },
    { sub: 'Making me fall in love again and again', grade: '∞' },
  ],
  remark: 'Exceptional student. Top of my heart since the very first bell. Needs no improvement at all.',

  frames: [
    { img: 9, era: 'The first bell', text: 'Two uniforms, one corridor, and a feeling I had no name for yet.' },
    { img: 17, era: 'The walk home', text: 'Same road, same sunset. I never wanted that road to end.' },
    { img: 10, era: 'Your smile, my laugh', text: 'I would say anything just to see you smile like that.' },
    { img: 13, era: 'Little ways you care', text: 'You fix my scarf without a word. I keep every one of those small things.' },
    { img: 12, era: 'When the world went quiet', text: 'A sky of snow-light, and only you and me in it.' },
    { img: 18, era: 'Home', text: 'From school days till now, wherever you are is where I want to be.' },
  ],

  chat: [
    'Happy Birthday, Jaanu 🎂💖',
    'It is 12:00 AM and the new year is only a few seconds old.',
    'And already the best thing about it is that it begins with your birthday.',
    'Back in school, I used to look for you in every corridor.',
    'Years later, I am still looking for you in every single day.',
    'Thank you for being my first, my favourite, and my forever.',
  ],
  replyHer: 'I love you, Anand 💖',
  replyHim: 'Best birthday gift I could ever get 🥹',

  scratchLine: 'My gift to you: all of me, all year long.',
  promises: ['A slow walk home, just like school days', 'A whole day, only yours', 'One “yes” to anything you ask'],

  wish: 'Whatever you wished for, I will spend this year helping it come true.',

  letter: [
    'Dear Jaanu, some people walk into your life quietly and rearrange everything without making a sound. That is what you did to me, back in the school days.',
    'You make ordinary days feel warm. You make me want to be softer, kinder, better, and you never even ask.',
    'Your birthday falls on the very first day of the year, and I think that is perfect: the whole year begins with you.',
    'Whatever this new year brings, I will keep choosing you, in every season and every ordinary day.',
  ],
}
