import { useState } from 'react'
import './App.css'
import Home from './components/pages/home/home'
import LoginContext from './context/loginContext'
import Dashboard from './components/pages/dashboard/dashboard'
import { BrowserRouter as Router,Routes,Route } from 'react-router'
import Subject from './components/pages/subject/subject'
import Main from './components/pages/subject/main/main'

function App() {

  const loginSetter = () =>
  {
    const status = Boolean(localStorage.getItem('logged'))
    return status
  }

  const [logged,setLogged] = useState<boolean>(loginSetter)

  return (
    <LoginContext.Provider value={{logged,setLogged}}>

      <Router>
        <Routes>
          <Route path='/' element={logged?<Dashboard/>:<Home />}/>
          <Route path='/subject/:subjectId/:categoryId' element={<Subject />} />
        </Routes>
      </Router>
    </LoginContext.Provider>
  )
}

export default App
