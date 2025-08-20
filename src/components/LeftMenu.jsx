import React from "react";

const LeftMenu = () => {
  return (
    <div className="hidden fixed  left-0 top-0 z-50 lg:flex pt-8  p-3    h-full ">
      <ul className="flex flex-col items-center gap-10 text-white font-thin text-xs">
        <li className="flex flex-col gap-2 justify-center items-center">
        <button>
          <img
            className="hidden sm:block hover:scale-110 transition-all "
            src="/list.svg"
            alt=""
          />
        </button>
</li>
        <li className="flex flex-col gap-2 justify-center items-center"> 
          <button><img src="/house-door.svg" alt="" /> Home</button>
        </li>
        <li className="flex flex-col gap-2"> <button><img src="/save.svg" alt="" />  About</button> </li>
        <li className="flex flex-col gap-2 justify-center items-center"> <button><img className='rounded-full h-10 w-10'  src="/download.jpg" alt="" />You</button> </li>
      </ul>
    </div>
  );
};

export default LeftMenu;
