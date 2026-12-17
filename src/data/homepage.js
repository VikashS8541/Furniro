import heroImage from "../assets/images/hero.webp";
import dining from "../assets/images/range-dining.webp";
import living from "../assets/images/range-living.webp";
import bedroom from "../assets/images/range-bedroom.webp";
import innerPeace from "../assets/images/room-inner-peace.webp";
import brightDining from "../assets/images/room-bright-dining.webp";
import familyTable from "../assets/images/room-family-table.webp";
import softRetreat from "../assets/images/room-soft-retreat.webp";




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