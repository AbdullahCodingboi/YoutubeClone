import { useState,useEffect,useContext } from 'react'
import './App.css'
import Header from './components/Header'
import TypeScroller from './components/TypeScroller'
import LeftMenu from './components/LeftMenu'
import MainBanner from './components/MainBanner'
import VideoPage from './components/VideoPage'
import { MyStoreContext } from './Store'
import { BrowserRouter,createBrowserRouter } from 'react-router-dom'
import { RouterProvider } from 'react-router-dom'
import axios from 'axios'
function App() {
  const router=createBrowserRouter([
    {
      path:'/',
      element:<MainBanner/>
    },
    {
      path: '/video/:id',
      element: <VideoPage />,
    },
  ])

const [videoData, setVideoData] = useState([]);
const apiKey = "AIzaSyCegR2ygDUCIjjEuUct8Jsu_czCKEEdv7s";
const maxResults = 33;
const url = `https://www.googleapis.com/youtube/v3/videos?part=snippet&chart=mostPopular&regionCode=US&maxResults=${maxResults}&key=${apiKey}`;

useEffect(() => {

axios.get(url)
.then(response=>{
  setVideoData(response.data.items)
  .catch(error=>{
    if(error.response){
      console.log('error:',error.response.status)

    }
    else if(error.request){
      console.log('n0 response:',error.request)
    }
    else{
      console.log('error',error.message)
    }

  })

  
})


}, [])

  return (
<>

<MyStoreContext.Provider value={{videoData,setVideoData}}>

<div className="grid md:grid-cols-[5%_95%] sm:grid-cols-1">
  <div className='md:col-start-1 md:col-end-2  hidden lg:flex h-full' >
<LeftMenu />
</div>

<div className='flex  flex-col col-start-2 col-end-3 '>
  <Header/>
  <RouterProvider router={router}/>  

    </div>


   </div>
  
 </MyStoreContext.Provider>
  </> 
    
  )
}

export default App
