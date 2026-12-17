import heroImage from "../assets/images/hero.webp";
import dining from "../assets/images/range-dining.webp";
import living from "../assets/images/range-living.webp";
import bedroom from "../assets/images/range-bedroom.webp";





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