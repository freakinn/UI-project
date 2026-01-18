import React from 'react'

const RightCard = (props) => {
  return (
    <div className="h-full w-60 relative overflow-hidden shrink-0 rounded-4xl">
      
      <img
        className="h-full w-full object-cover"
        src={props.img}
        alt=""
      />

      {/* Gradient Shadow */}
      <div className="absolute bottom-0 left-0 h-1/2 w-full bg-linear-to-t from-black to-transparent"></div>

      {/* Content */}
      <div className="absolute top-0 left-0 h-full w-full flex flex-col justify-between">
        <h2 className="text-amber-50rounded-full h-10 w-10 m-3 flex justify-center items-center z-10 text-3xl font-extrabold text-amber-50">
            {props.id+1}
        </h2>

        <h1 className="text-5xl p-5 pb-5 font-extrabold text-amber-50 z-10">
          {props.name}<br /> <span className="text-xs italic">{props.game}</span>
        </h1>
      </div>

    </div>
  )
}

export default RightCard
