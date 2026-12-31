import React from 'react'
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import CreatePost from'./pages/CreatePost'
import Feed from './pages/Feed'

const App = () => {
  <p>Hello</p>
  return (
    <Router>
      <Routes>
        <Route path='/create-post' element={<CreatePost/>}/>
        <Route path='/Feed' element={<Feed />} />
      </Routes>
    </Router>
  )
}

export default App;

