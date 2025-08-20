import React from 'react'

const TypeScroller = () => {
    const videoGenres = [
        "Music",
        "Gaming",
        "Vlogs",
        "Education",
        "Tech",
        "Cooking",
        "Fitness",
        "Travel",
        "Comedy",
        "Unboxing",
        "DIY",
        "Movies",
        "Sports",
        "News",
        "ASMR",
        "Science",
        "Nature",
        "Documentary",
        "Art ",
        "Pets ",
        "Lifestyle",
        "Health ",
        "Food ",
        "Fashion",
        "Beauty",
        "Photography",
        "Challenges",
        "Pranks",
        "Business ",
        "Motivational",
        "Magic ",
        "Cars "
      ];
      
  return (
    <div className='relative z-0 p-3 overflow-x-auto gap-2 hidden lg:flex'>
        {videoGenres.map((label,index)=>(
            <button className='bg-[#3F3F3F] h-8 p-1 rounded-lg text-white hover:bg-[#353535]'  key={index}>
                    {label}
            </button>
        ))}

    </div>
  )
}

export default TypeScroller