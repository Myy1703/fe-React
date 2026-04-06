import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'


// function CallName (name, address, gender) { // props : property
//   return <h1>CallName</h1>
// }

function CallName(props) { // props : property
  return (
    <>
    <h1>CallName {props.name}</h1>
    <p>alamat aku {props.address}</p>
    <p>Jenis Kelamin {props.gender}</p>
    </>
  ); 
}

function User ({user}) {
  return (
    <>
    <h1>Nama {user.name}</h1>
    <p>Phone {user.phone}</p>
    </>
  )
}
function App() {
  const [count, setCount] = useState(0); //perubah data di dalam component
  const [name, setName] = useState("Jokowi");

  const dataUser = {
    name: "Jokowi",
    phone: "08123456789"
  };

  return (
    <>
     <section>
      <h1>Nama : {name}</h1>

      <input type="text" onChange={(e)=> setName(e.target.value)}/>
      {/* <button onClick={function(){}}></button> */}
      {/* <button onClick={()=> setCount(count + 1)}>Tambah</button>
      <button onClick={()=> setCount(count - 1)}>Kurang</button> */}
     </section>
    </>
  )
}

export default App
