import React from 'react'
import RightCard from './RightCard'

const Right = (props) => {
  return (
    <div id='right' className="h-full gap-10 overflow-x-auto flex flex-nowrap
     w-2/3 ml-4 mr-4 ">
      {props.ch.map(function(f,idx){
        return <RightCard key={idx} id={idx} img={f.img} name={f.name} game={f.game}/>
      })}
    </div>
  )
}

export default Right