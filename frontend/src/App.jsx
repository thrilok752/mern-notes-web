import React from 'react'
import {Routes,Route} from 'react-router'
import HomePage from './pages/HomePage'
import CreateNotePage from './pages/CreateNotePage'
import DetailNotePage from './pages/DetailNotePage'
import toast from 'react-hot-toast'

const App = () => {
  return (
    <div data-theme='retro'>
      <Routes>
        <Route path='/' element={<HomePage/>} />
        <Route path='/create' element={<CreateNotePage/>} />
        <Route path='/note/:id' element={<DetailNotePage/>} />
      </Routes>
    </div>
  )
}

export default App

