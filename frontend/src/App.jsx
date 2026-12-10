import { Route, Routes } from "react-router"
import NewPost from "./Components/NewPost"
import Home from "./Components/Home"
import Details from "./Components/Details"
import { useState } from "react"

const App = () => {

  const[refresh, setRefresh] = useState(false)
  const deleteBlog = (id) => {
    fetch(`http://127.0.0.1:8000/api/news/${id}/`,{
      method:"DELETE"
    }).then(resp => setRefresh(!refresh));
  }

  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path='/new-post' element={<NewPost />}/>
        <Route path="/full-news/:id" element={<Details onDelete={deleteBlog} />}/>
      </Routes>
    </div>
  )
}

export default App