import { useState } from 'react'
import './App.css'
import Home from './components/pages/home/home'
import LoginContext from './context/loginContext'
import Dashboard from './components/pages/dashboard/dashboard'

function App() {

  const loginSetter = () =>
  {
    const status = Boolean(localStorage.getItem('logged'))
    return status
  }

  const [logged,setLogged] = useState<boolean>(loginSetter)

  return (
    <LoginContext.Provider value={{logged,setLogged}}>
      {logged?<Dashboard/>:<Home />}
    </LoginContext.Provider>
  )
}

export default App
