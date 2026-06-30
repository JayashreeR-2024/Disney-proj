import React, { useState } from 'react'
import { Link } from "react-router-dom";  
import logo from './../assets/Images/logo.png'
import { HiHome, HiMagnifyingGlass, HiStar, HiPlayCircle, HiTv } from "react-icons/hi2";
import { HiPlus, HiDotsVertical } from "react-icons/hi";
import HeaderItem from './HeaderItem';

function Header() {
  const [toggle, setToggle] = useState(false);

  const menu = [
    { name: 'HOME', icon: HiHome, path: '/' },
    { name: 'SEARCH', icon: HiMagnifyingGlass, path: '/search' },
    { name: 'WATCHLIST', icon: HiPlus, path: '/watchlist' },
    { name: 'ORIGINALS', icon: HiStar, path: '/originals' },
    { name: 'MOVIES', icon: HiPlayCircle, path: '/movies' },
    { name: 'SERIES', icon: HiTv, path: '/series' }
  ];

  return (
    <div className='flex items-center gap-8 justify-between p-5'>
      <div className='flex gap-8 items-center'>
        <img src={logo} className='w-[80px] md:w-[115px] object-cover' />

        {/* Desktop Menu */}
        <div className='hidden md:flex gap-8'>
          {menu.map((item) => (
            <Link to={item.path} key={item.name}>
              <HeaderItem name={item.name} Icon={item.icon} />
            </Link>
          ))}
        </div>

        {/* Mobile Menu */}
        <div className='flex md:hidden gap-5'>
          {menu.map((item, index) => index < 3 && (
            <Link to={item.path} key={item.name}>
              <HeaderItem name={''} Icon={item.icon} />
            </Link>
          ))}

          <div className='md:hidden' onClick={() => setToggle(!toggle)}>
            <HeaderItem name={''} Icon={HiDotsVertical} />
            {toggle && (
              <div className='absolute mt-3 bg-[#121212] border-[1px] border-gray-700 p-3 px-5 py-4'>
                {menu.map((item, index) => index > 2 && (
                  <Link to={item.path} key={item.name}>
                    <HeaderItem name={item.name} Icon={item.icon} />
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <img
        src="https://ps.w.org/user-avatar-reloaded/assets/icon-256x256.png?rev=2540745"
        className='w-[40px] rounded-full'
      />
    </div>
  );
}

export default Header;