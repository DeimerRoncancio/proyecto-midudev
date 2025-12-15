// import { useState } from 'react'
import Profile from './profile'
import Img from '../assets/img.jpg'
import Img2 from '../assets/img2.jpg'
import Img3 from '../assets/img3.jpg'

export default function ProfileSection() {
  const format = (userName) => <span>{`@${userName}`}</span>

  const users = [
    {
      key: 1,
      name: "Armando Guerra",
      userName: "armandoguerra",
      img: Img
    },
    {
      key: 2,
      name: "Rosa Melano",
      userName: "rosa-melano",
      img: Img2
    },
    {
      key: 3,
      name: "Maria Becerra",
      userName: "soybecerra",
      img: Img3
    }
  ]

  return (
    <div className="p-6 bg-[#0a0f1c] w-[420px] h-[350px] rounded-xl shadow-[0_0_11px_#8BA4C6]">
      <h2 className='text-xl pb-6'>Perfiles disponibles</h2>
      <div className='gap-3 flex flex-col'>
        {
          users.map(({key, name, userName, img}) => (
            <Profile key={key} formatUserName={format} name={name} userName={userName} img={img} />
          ))
        }
      </div>
    </div>
  )
}
