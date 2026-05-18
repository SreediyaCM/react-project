import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Add from './pages/Add'
import View from './pages/View'
import './App.css'


function App() {


  return (
    <>
      <BrowserRouter>
        <div className='head'>
          <h1><b>Student Management System </b></h1>
          <nav>
            <Link to="/">Home</Link>
            <Link to="/Add">AddStudent</Link>
            <Link to="/View">ViewStudent</Link>

          </nav>
        </div>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/Add' element={<Add />} />
          <Route path='/View' element={<View />} />

        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
