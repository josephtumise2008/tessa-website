export const EMAIL = 'tessadunn@evangelospress.com'

export const SQUARE = {
  storybook: 'https://square.link/u/chYycdsS',
  coloring: 'https://square.link/u/s7qWwVR9',
  bundle: 'https://square.link/u/ITR7PeyD',
}

export const AMAZON = {
  storybook: 'https://www.amazon.com/dp/B0FPGB1TRM',
  kindle: 'https://www.amazon.com/dp/B0FNS24KH7',
  coloring: 'https://www.amazon.com/dp/B0FPR927CW',
  reviews: 'https://www.amazon.com/dp/B0FPGB1TRM#customerReviews',
}

export const books = [
  {
    id: 'storybook',
    title: 'The Angel Feather',
    meta: 'Storybook · Ages 3–7 · 40 pages',
    text: 'A royal brother and sister, a castle full of hidden surprises, and the angels who keep them safe. A gentle bedtime story about love, courage and prayer.',
    price: '$17.99',
    img: '/img/fireplace.jpg',
    alt: 'The Angel Feather storybook and coloring book by a fireplace',
    buy: SQUARE.storybook,
    amazon: AMAZON.storybook,
  },
  {
    id: 'bundle',
    title: 'The Angel Feather Bundle',
    meta: 'Storybook + coloring book',
    text: 'Read the story together, then let them color the castle, the prince, the princess and the angels. The gift grandparents keep coming back for.',
    price: '$25.00',
    was: '$28.98',
    img: '/img/cocoa.jpg',
    alt: 'The Angel Feather storybook and coloring book with a cup of cocoa',
    buy: SQUARE.bundle,
    featured: true,
  },
  {
    id: 'coloring',
    title: 'The Coloring Book',
    meta: 'Companion · Ages 4–10 · 38 pages',
    text: "Every scene from the story, ready for crayons. Keeps little hands busy and the story's message close.",
    price: '$10.99',
    img: '/img/kids.jpg',
    alt: 'Two children opening The Angel Feather by a Christmas tree',
    buy: SQUARE.coloring,
    amazon: AMAZON.coloring,
  },
]

export const reviews = [
  { quote: 'This children’s book is uplifting and encouraging! Helping young children to realize they are never alone.', name: 'Kim Gibbs' },
  { quote: 'A wonderful children’s story about the power of our faith… Love the story and can’t wait to share it with my grandson!', name: 'Mark' },
  { quote: 'What a wonderful story! I can’t wait to read it to my granddaughter!', name: 'Dianne' },
]

export const media = [
  { kind: 'NEWSPAPER', title: 'The National Herald', text: 'Interview on the book and her Greek heritage' },
  { kind: 'PODCAST', title: 'KCR Podcast', text: "Faith, angels and children's literature", url: 'https://kcrpodcast.com/episode/embracing-the-divine-insights-from-tessa-dunn-on-faith-angels-and-childrens-literature/' },
  { kind: 'PODCAST', title: 'Legacy Stories, Ep. 33', text: '"Angels Among Us"', url: 'https://shows.async.com/legacy-stories-podcast-PdNjSQT6/ep-33-tessa-dunn-angels-among-us-Iwn8TPd5' },
  { kind: 'PROFILE', title: 'Influential Women', text: 'Reinventing yourself at any age', url: 'https://influentialwomen.com/connect/tessa-dunn' },
]

export const socials = [
  { name: 'Facebook', url: 'https://www.facebook.com/profile.php?id=100069466331344' },
  { name: 'Instagram', url: 'https://www.instagram.com/tessadunn2025/' },
  { name: 'YouTube', url: 'https://www.youtube.com/channel/UCUGJMEThiL3kCXMZuoRS6jg' },
  { name: 'TikTok', url: 'https://www.tiktok.com/@dunnfam0' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/tessa-dunn-a086a715/' },
]
