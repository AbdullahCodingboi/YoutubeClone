import React,{ useEffect,useState } from 'react'
import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { MyStoreContext } from '../Store';
const MainBanner = () => {

 const value=useContext(MyStoreContext)

  return (
    <div className='flex relative z-0  gap-2 flex-wrap p-4 justify-center '>
      {value.videoData.map((Item,index)=>(
        <div className='w-full flex flex-col items-start text-start lg:w-[30%]'>
            <img key={index} className='rounded-lg' src={Item.snippet.thumbnails.high.url} alt="Video Thumbnail" />
             <Link className='w-full' to={`/video/${Item.id}`}><h3 className="text-center w-full text-white overflow-hidden mt-2 title">{Item.snippet.title}</h3>
             <h3 className='text-sm text-gray-400'>{Item.snippet.channelTitle}</h3></Link>
            
             </div>
      ))}

    </div>
  )
}

export default MainBanner