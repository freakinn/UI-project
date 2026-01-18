import React from 'react'
import Section1 from './components/Section1/Section1'
import Section2 from './components/Section2/Section2'

const ch=[
{
    img:"https://i.pinimg.com/1200x/99/48/b1/9948b1e5c2714090f47ae0e046af0f61.jpg",
    name:"Tommy Vercetti",
    game:"GTA Vice City"
},
{
    img:"https://i.pinimg.com/1200x/a3/76/63/a37663158506058a360491b576fbfda0.jpg",
    name:"Trevor Philips",
    game:"GTA 5"
},
{
  img:"https://i.pinimg.com/736x/35/ce/db/35cedb7e79e4d1d6b357b1206727a4f6.jpg",
  name:"Ryder",
  game:"GTA Sanandreas"
},
{
  img:"https://i.pinimg.com/1200x/04/5f/ad/045fad5505e095e990986f9432ec7c46.jpg",
  name:"Lucia",
  game:"GTA 6"
},
{
  img:"https://i.pinimg.com/736x/ac/e6/6d/ace66d7ca3aa7cb80313ee3e9992fc0c.jpg",
  name:"Carrl Johnson",
  game:"GTA Sanandreas"
}
]

const App = () => {
  return (
    <div>
      <Section1 ch={ch}/>
    </div>
  )
}

export default App