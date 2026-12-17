import heroImage from "../assets/images/hero.webp";
import dining from "../assets/images/range-dining.webp";
import living from "../assets/images/range-living.webp";
import bedroom from "../assets/images/range-bedroom.webp";
import innerPeace from "../assets/images/room-inner-peace.webp";
import brightDining from "../assets/images/room-bright-dining.webp";
import familyTable from "../assets/images/room-family-table.webp";
import softRetreat from "../assets/images/room-soft-retreat.webp";
import gallery1 from "../assets/images/gallery-armchair.webp";
import gallery2 from "../assets/images/gallery-bedroom.webp";
import gallery3 from "../assets/images/gallery-brick.webp";
import gallery4 from "../assets/images/gallery-desk.webp";
import gallery5 from "../assets/images/gallery-dining.webp";
import gallery6 from "../assets/images/gallery-frame.webp";
import gallery7 from "../assets/images/gallery-kitchen.webp";
import gallery8 from "../assets/images/gallery-stools.webp";
import gallery9 from "../assets/images/room-bright-dining.webp";



export const heroData = {
  subtitle: "New Arrival",
  title: "Discover Our New Collection",
  description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis.",
  image: heroImage,
  buttonText: "Buy Now",
  buttonLink: "/shop",
};


export const categoryData = [
  {
    id: 1,
    name: "Dining",
    slug: "dining",
    image: dining,
  },
  {
    id: 2,
    name: "Living",
    slug: "living",
    image: living,
  },
  {
    id: 3,
    name: "Bedroom",
    slug: "bedroom",
    image: bedroom,
  },
]

export const roomData = [
  {
    id: 1,
    title: "Inner Peace",
    category: "Bed Room",
    image: innerPeace,
    slug: "bedroom",
  },
  {
    id: 2,
    title: "Bright Dining",
    category: "Dining Room",
    image: brightDining,
    slug: "dining",
  },
  {
    id: 3,
    title: "Soft Retreat",
    category: "Bed Room",
    image: softRetreat,
    slug: "bedroom",
  },
  {
    id: 4,
    title: "Family Table",
    category: "Dining Room",
    image: familyTable,
    slug: "dining",
  },
];


export const galleryData = [
  {
    id: 1,
    image: gallery1,
    alt: "gallery-armchair",
  },
  {
    id: 2,
    image: gallery2,
    alt: "gallery-bedroom",
  },
  {
    id: 3,
    image: gallery3,
    alt: "gallery-brick",
  },
  {
    id: 4,
    image: gallery4,
    alt: "gallery-desk",
  },
  {
    id: 5,
    image: gallery5,
    alt: "gallery-dining",
  },
  {
    id: 6,
    image: gallery6,
    alt: "gallery-frame",
  },
  {
    id: 7,
    image: gallery7,
    alt: "gallery-kitchen",
  },
  {
    id: 8,
    image: gallery8,
    alt: "gallery-stools",
  },
  {
    id: 9,
    image: gallery9,
    alt: "room-bright-dining",
  },
];