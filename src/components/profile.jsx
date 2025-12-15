import { useState } from 'react'

// eslint-disable-next-line react/prop-types
export default function Profile({ formatUserName, name, userName, img }) {
  const [isFollowing, setIsFollowing] = useState(false);

  const text = isFollowing ? "Siguiendo" : "Seguir"
  const isFollowClass = isFollowing 
    ? "group w-[160px] text-white border hover:text-red-600 hover:border-red-600"
    : "bg-white text-black hover:bg-[#cbe1ff]"

  return (
    <div className="bg-[#03060A] w-full rounded-xl flex place-content-between items-center p-3">
        <div className='flex'>
          <img className='h-[50px] w-[50px] object-cover rounded-full mr-3' src={img} />
          <div>
            <h3>{name}</h3>
            <span className='text-sm font-thin text-[#526881]'>{formatUserName(userName)}</span>
          </div>
        </div>
        <button className={`${isFollowClass} rounded-full p-2 px-5 font-semibold transition`}
        onClick={()=> setIsFollowing(!isFollowing)}>
          <span className="group-hover:hidden">{text}</span>
          <span className="hidden group-hover:block">Dejar de seguir</span>
        </button>
    </div>
  )
}
