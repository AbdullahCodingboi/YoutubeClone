import React,{useContext,useState} from 'react'
import { MyStoreContext } from '../Store'
import { useParams } from 'react-router-dom';
import MainBanner from './MainBanner';
import { Link } from 'react-router-dom';
const VideoPage = () => {
  const [Description, setDescription] = useState(false)
  function ToggleDescription(){
    setDescription(!Description)

  }
  const value=useContext(MyStoreContext);
  const { id } = useParams();
  const charLimit=100;
  const FullDescription=value.videoData.find(channel=>channel.id===id)?.snippet?.description|| "";
  return (
    <div className='grid grid-cols-1 lg:grid-cols-[70%_30%] p-5'>
        <div className='sm:col-start-1 sm:col-end-3 lg:col-end-2 w-full'>
        <iframe  width="100%" height="350" className='rounded-2xl ' src={`https://www.youtube.com/embed/${id}`} title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
        <h1 className='text-white text-2xl mt-2 title'>{value.videoData.find(video => video.id === id)?.snippet?.title}</h1>
        <div className='flex w-full justify-between items-center'> 
        <div className='flex items-center gap-2 mt-3'>
          <h1  className='text-white text-lg  title'>{value.videoData.find(channel=>channel.id===id)?.snippet?.channelTitle}</h1>
          <button className='bg-white rounded-3xl p-2 text-black'>Subscribe</button>
        </div>
        <div>
          <button><img src="src/assets/hand-thumbs-down.svg" alt="" /></button>
          <button><img src="src/assets/hand-thumbs-up.svg" alt="" /></button>
        </div>
        </div>
    <div className="bg-[#444444] text-white mt-4 w-full rounded-lg p-3">
      {Description?FullDescription:FullDescription.slice(0,charLimit)

      }    
    <button className='text-blue m-3' onClick={ToggleDescription}>{Description?'Show less':'Show more'}</button>
    </div>
</div>




<div className="lg:col-start-2 lg:col-end-3 flex w-full m-0 p-0">
  <div className="flex flex-col relative z-0 gap-2 flex-wrap pl-2 justify-center w-full">
    {value.videoData.map((Item, index) => (
      <div key={index} className="w-full max-w-[400px] flex flex-col items-start">
        <img className="w-full h-auto object-cover rounded-2xl" src={Item.snippet.thumbnails.high.url} alt="Video Thumbnail" />
        <Link className="w-full" to={`/video/${Item.id}`}>
          <h3 className="text-center w-full text-white overflow-hidden text-ellipsis whitespace-nowrap title">
            {Item.snippet.title}
          </h3>
          <h3 className="text-sm text-gray-400">{Item.snippet.channelTitle}</h3>
        </Link>
      </div>
    ))}
  </div>
</div>



    </div>
  )
}

export default VideoPage