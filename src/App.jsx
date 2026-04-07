import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
// import './App.css'
// import TodoList from './components/Todolist'
import LoginPage from './pages/LoginPages'
import LoginPages from './pages/LoginPages.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';



// function CallName (name, address, gender) { // props : property
//   return <h1>CallName</h1>
// }

// function CallName(props) { // props : property
//   return (
//     <>
//     <h1>CallName {props.name}</h1>
//     <p>alamat aku {props.address}</p>
//     <p>Jenis Kelamin {props.gender}</p>
//     </>
//   ); 
// }

// function User ({user}) {
//   return (
//     <>
//     <h1>Nama {user.name}</h1>
//     <p>Phone {user.phone}</p>
//     </>
//   )
// }
// function App() {
//   const [count, setCount] = useState(0); //perubah data di dalam component
//   const [name, setName] = useState("Jokowi");

//   const dataUser = {
//     name: "Jokowi",
//     phone: "08123456789"
//   };

//   return (
//     <>
//       <LoginPages />
//       <RegisterPage />
//     </>
//   )
// }


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPages />} />
        <Route path="/login" element={<LoginPages />}></Route>
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/Dashboard" element={<DashboardPage />} />
      </Routes>
    </Router>
  )
}

export default App
