import React, { useState } from "react";
import logo from "./../assets/Images/logo.png";
import {
  HiHome,
  HiMagnifyingGlass,
  HiStar,
  HiPlayCircle,
  HiTv,
} from "react-icons/hi2";
import { HiPlus, HiDotsVertical } from "react-icons/hi";
import HeaderItem from "./HeaderItem";
function Header() {
    const [toggle, setToggle] = useState(false);
  const menu = [
    {
      name: "HOME",
      icon: HiHome,
    },
    {
      name: "SEARCH",
      icon: HiMagnifyingGlass,
    },
    {
      name: "WATCH LIST",
      icon: HiPlus,
    },
    {
      name: "ORIGINALS",
      icon: HiStar,
    },
    {
      name: "MOVIES",
      icon: HiPlayCircle,
    },
    {
      name: "SERIES",
      icon: HiTv,
    },
  ];

  return (
    <div className="px-4 md:px-7 py-3 md:py-4 flex items-center justify-between gap-3">
    <div className="flex items-center text-center gap-3 md:gap-8">

      <img src={logo} className="w-[100px] object-cover md:w-[115px]" />
      <div className="hidden md:flex items-center text-center gap-3 md:gap-8">
      {menu.map((item) => (
        <HeaderItem key={item.name} name={item.name} Icon={item.icon} />
      ))}
      </div>
      <div className="md:hidden flex items-center text-center gap-3">
      {menu.map((item,index) =>index<3&&(
        <HeaderItem key={item.name} name={''} Icon={item.icon} />
      ))}
      <div className="md:hidden py-4 relative" onClick={()=>setToggle(!toggle)}>
        <HeaderItem name={''} Icon={HiDotsVertical}/>
       {toggle?  <div className="absolute right-0 top-10 mt-1 z-50 min-w-max bg-[#121212] border border-gray-700 px-3 py-2 rounded-lg shadow-xl">
        {menu.map((item,index) =>index>2&&(
        <HeaderItem key={item.name} name={item.name} Icon={item.icon} />
      ))} 
        </div>:null}
      </div>
      </div>

    </div>
    <img className="w-[50px] rounded-full" src="https://ps.w.org/user-avatar-reloaded/assets/icon-256x256.png?rev=2540745"  />
    </div>
  );
}

export default Header;
