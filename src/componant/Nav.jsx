import React from "react";
const navigationData = [
  {
    id: 1,
    name: "Home",
    url: "/"
  },
  {
    id: 2,
    name: "About",
    url: "/about"
  },
  {
    id: 3,
    name: "Services",
    url: "/services"
  },
  {
    id: 4,
    name: "Blog",
    url: "/blog"
  },
  {
    id: 5,
    name: "Contact",
    url: "/contact"
  }
];

const Nav = () => {
  return (
    <nav >
       <ul className='flex flex-nowrap'> {
            navigationData.map(rout=>  <li key={rout.id} className='mr-20'>
                <a href="/">{rout.name}</a></li>)
        }</ul>
      {/* <ul className='flex'>
        <li className='mr-10'><a href="/">home</a></li>
        <li className='mr-10'><a href="about">about</a></li>
        <li className='mr-10'><a href="/blog">blog</a></li>
    </ul> */}
    </nav>
  );
};

export default Nav;
