import { useEffect } from 'react'
import './App.css'
import { useNavigate } from 'react-router';

function App() {
  

  const nav = useNavigate();
 useEffect(() => {
    const timer = setTimeout(() => {
  nav('/home');
  }, 2000);
  return () => clearTimeout(timer);
 }, [nav])
   return (
    <p>loading...</p>
   )
}

export default App
