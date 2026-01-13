import React, { useContext, useState } from 'react'
import SideBar from '../components/SideBar'
import ChatContainer from '../components/ChatContainer'
import RightSideBar from '../components/RightSideBar'
import { ChatContext } from '../../context/ChatContext'

const HomePage = () => {
  const {selectedUser} = useContext(ChatContext)


  return (
    <div className='border w-full h-screen text-white px-[15%] py-[5%]'>
      <div className={` border-2 border-gray-800 rounded-2xl overflow-hidden 
      h-[100%] grid  relative  ${selectedUser ? 'md:grid-cols-[1fr_1.5fr_1fr] xl:grid-cols-[1fr_2fr_1fr]' : 
        `grid-cols-2`}`}>
        <SideBar />
        <ChatContainer />
        <RightSideBar />
      </div>
    </div>
  )
}

export default HomePage
