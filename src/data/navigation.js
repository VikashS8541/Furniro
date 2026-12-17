import {
  UserExclamationPoint,
  Search,
  Heart,
  ShoppingCart,
} from "lucide-react";

export const navMenu = [
  {
    name: "Home",
    link: "/",
  },
  {
    name: "Shop",
    link: "/shop",
  },
  {
    name: "About",
    link: "/about",
  },
  {
    name: "Contact",
    link: "/contact",
  },
];

export const extraIcons = [
  {
    icon: UserExclamationPoint,
    link: "/",
    text: "My Account",
    textId: "user",
  },
  {
    icon: Search,
    link: "/",
  },
  {
    icon: Heart,
    link: "/wishlist",
  },
  {
    icon: ShoppingCart,
    link: "/cart",
  },
];

export const helpMenu = [
  {
    name:"Payment Options",
    link:"/payment-options"
  },
  {
    name:"Returns",
    link:"/returns"
  },
  {
    name:"Privacy Policies",
    link:"/privacy-policy"
  },

]