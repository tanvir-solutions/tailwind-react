import { Menu, X } from "lucide-react";
import React, { useState } from "react";
const navigationData = [
  {
    id: 1,
    name: "Home",
    url: "/",
  },
  {
    id: 2,
    name: "About",
    url: "/about",
  },
  {
    id: 3,
    name: "Services",
    url: "/services",
  },
  {
    id: 4,
    name: "Blog",
    url: "/blog",
  },
  {
    id: 5,
    name: "Contact",
    url: "/contact",
  },
];

const Nav = () => {
  const [open, setOpen] = useState(false);
  const links = navigationData.map((rout) => (
    <li key={rout.id} className="mr-10">
      <a href="/">{rout.name}</a>
    </li>
  ));
  return (
    <nav className="flex justify-between mx-5 mt-2">
      <span className="flex" onClick={() => setOpen(!open)}>
        {open ? (
          <X className="md:hidden"></X>
        ) : (
          <Menu className="md:hidden"></Menu>
        )}
        <ul className={`md:hidden absolute duration-1000  text-black ${open ? 'top-8':'-top-40'} `}>{links}</ul>

        <h1>My Navbar</h1>
      </span>
      <ul className="md:flex hidden">{links}</ul>
      <button>sing in</button>
    </nav>
  );
};

export default Nav;
