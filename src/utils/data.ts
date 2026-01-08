import tour1 from '../images/tour-1.jpeg'
import tour2 from '../images/tour-2.jpeg'
import tour3 from '../images/tour-3.jpeg'
import tour4 from '../images/tour-4.jpeg'
import tour5 from '../images/tour-5.jpeg'
import tour6 from '../images/tour-6.jpeg'

export const pageLinks = [
  { id: 1, href: '#home', text: 'home' },
  { id: 2, href: '#about', text: 'about' },
  { id: 3, href: '#services', text: 'services' },
  { id: 4, href: '#tours', text: 'tours' },
]
export const socialLinks = [
  { id: 1, href: 'https://www.facebook.com', icon: 'fab fa-facebook' },
  { id: 2, href: 'https://www.instagram.com', icon: 'fab fa-instagram' },
  { id: 3, href: 'https://www.youtube.com', icon: 'fab fa-youtube' },
]

export const services = [
  {
    id: 1,
    icon: 'fas fa-wallet fa-fw',
    title: 'saving money',
    text: 'We offer competitive rates and deals. Get the best value for your trip.',
  },
  {
    id: 2,
    icon: 'fas fa-tree fa-fw',
    title: 'endless hiking',
    text: "Explore pristine trails and routes. Discover nature's hidden gems.",
  },
  {
    id: 3,
    icon: 'fas fa-socks fa-fw',
    title: 'amazing comfort',
    text: 'Relax in premium accommodations. Recharge in total style and ease.',
  },
]

export const tours = [
  {
    id: 1,
    image: tour1,
    title: 'Tibet Adventure',
    info: ` Immerse yourself in the breathtaking landscapes of the Himalayas. Visit ancient monasteries, experience authentic Tibetan culture, and witness the majesty of Everest.`,
    location: 'china',
    duration: 6,
    cost: 2100,
  },
  {
    id: 2,
    image: tour2,
    title: 'best of java',
    info: ` Journey through the heart of Indonesia. Discover volcanic landscapes, lush rice terraces, ancient temples like Borobudur, and the vibrant local traditions.`,
    location: 'indonesia',
    duration: 11,
    cost: 1400,
  },
  {
    id: 3,
    image: tour3,
    title: 'explore hong kong',
    info: ` Experience the dazzling city lights and towering skyscrapers. Enjoy world-class dining, bustling night markets, and a unique blend of tradition and modernity.`,
    location: 'hong kong',
    duration: 8,
    cost: 5000,
  },
  {
    id: 4,
    image: tour4,
    title: 'kenya highlights',
    info: ` Embark on the ultimate African safari adventure. Witness the "Big Five" in their natural habitat, explore vast savannahs, and camp under starlit skies.`,
    location: 'kenya',
    duration: 20,
    cost: 3300,
  },
  {
    id: 5,
    image: tour5,
    title: 'Serengeti Safari',
    info: ` Witness the spectacular wildlife of the Serengeti plains. Watch herds of zebras and wildebeest migrate across the lush landscape on an unforgettable journey.`,
    location: 'Tanzania',
    duration: 12,
    cost: 2900,
  },
  {
    id: 6,
    image: tour6,
    title: 'Magic Of India',
    info: ` Marvel at the iconic Taj Mahal at sunrise. Explore chaotic bazaars, historic forts, and taste the incredible flavors of the Golden Triangle.`,
    location: 'india',
    duration: 10,
    cost: 1800,
  },
]
