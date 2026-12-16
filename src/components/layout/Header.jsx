import { Link, NavLink } from "react-router";
import Container from "../common/Container";
import logo from "../../assets/logo.svg";
import {
  UserExclamationPoint,
  Search,
  Heart,
  ShoppingCart,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";

const navMenu = [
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

const extraIcons = [
  {
    icon: <UserExclamationPoint />,
    link: "/",
    text: "My Account",
    textId: "user",
  },
  {
    icon: <Search />,
    link: "/",
  },
  {
    icon: <Heart />,
    link: "/",
  },
  {
    icon: <ShoppingCart />,
    link: "/",
  },
];

const Header = () => {
  // Menu Toggle State
  const [menuToggle, setMenuToggle] = useState(false);

   // Open Menu
  const openMenu = () => {
    setMenuToggle(true);
  };

  // Close Menu
  const closeMenu = () => {
    setMenuToggle(false);
  };

  const userIcon = extraIcons.find((item) => item.textId === "user");

  return (
    <header className="relative z-50 border-b border-border bg-white">
      <Container className="flex items-center justify-between py-6">
        <Link className="flex items-center gap-2" to="/">
          <img src={logo} alt="Header Logo" />
          <h2 className="text-3xl font-bold">Furniro</h2>
        </Link>
        <div
          className={`
    fixed inset-0 z-30 bg-black/50
    transition-opacity duration-300 lg:hidden
    ${menuToggle ? "opacity-100 visible" : "opacity-0 invisible"}
  `}
          onClick={closeMenu}
        />
        <nav
          id="main-navigation"
          className={`
    fixed right-0 top-0 z-40
    flex h-dvh w-[80%] max-w-[320px]
    flex-col items-start gap-6
    bg-white px-6 pb-24 pt-8
    overflow-y-auto
    transition-all ease-in-out
    lg:static lg:h-auto lg:w-auto lg:max-w-none
    lg:flex-row lg:items-center lg:gap-8
    lg:overflow-visible lg:p-0 lg:translate-x-0
    lg:visible lg:transition-none
    ${menuToggle ? "translate-x-0 visible" : "translate-x-full invisible"}
  `}
        >
          <div className="mob-logo-icon flex items-center justify-between w-full lg:hidden">
            <Link className="flex items-center gap-2" to="/" onClick={closeMenu}>
              <img src={logo} alt="Header Logo" />
              <h2 className="text-3xl font-bold">Furniro</h2>
            </Link>
            <X onClick={closeMenu} size={28} />
          </div>


          {navMenu.map((nav) => (
            <NavLink
              to={nav.link}
              key={nav.link}
              onClick={closeMenu}
            >
              {nav.name}
            </NavLink>
          ))}
          {userIcon && (
            <Link
              className="flex items-center gap-2 lg:hidden"
              onClick={closeMenu}
            >
              <span>{userIcon.icon}</span>
              <h6>{userIcon.text}</h6>
            </Link>
          )}
        </nav>
        <div
          id="extra-icons"
          className="ml-auto mr-2 lg:ml-0 lg:mr-0 extra-link-icons flex items-center gap-4"
        >
          {extraIcons.map((item, id) => (
            <Link
              to={item.link}
              key={id}
              className={`items-center gap-2 justify-center ${item.textId === "user" ? "hidden lg:flex" : "flex"}`}
              onClick={closeMenu}
            >
              {item.icon}
            </Link>
          ))}
        </div>
        <button
             type="button"
            className="flex items-center justify-center text-dark lg:hidden"
            onClick={openMenu}
            aria-label="Open Menu"
            aria-expanded={menuToggle}
            aria-controls="main-navigation"
        >
          <Menu size={28} />
        </button>
      </Container>
    </header>
  );
};

export default Header;
