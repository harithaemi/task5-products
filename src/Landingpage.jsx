import React from 'react'
import banner from './assets/banners-02.png'
const Landingpage = () => {
  return (
    <div className='flex h-auto relative'>
      <img src={banner} />
      <button className=' absolute w-32 h-12 cursor-pointer bottom-14 left-1/2 -translate-x-1/2'></button>
    </div>
  )
}

export default Landingpage
