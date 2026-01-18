import React from 'react'
import Navbar from './Navbar'
import Left from './Left'
import Right from './Right'

const Section1 = (props) => {
  return (
    <div className='h-screen w-full bg-gray-300 flex flex-col'>
      <Navbar />
      <div className="flex flex-1 items-center justify-between">
        <Left />
        <Right ch={props.ch}/>
      </div>
    </div>
  )
}

export default Section1