import React, { useState } from 'react'
import Register from './components/Register'
import Login from './components/Login'

const App = () => {
  const [toggle, setToggle] = useState(true)
  return (
    <div>
      {toggle? (<Register setToggle={setToggle}/> ): <Login setToggle={setToggle}/>}
    </div>
  )
}

export default App
