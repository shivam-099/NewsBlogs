import { Route, Routes } from "react-router"
import NewPost from "./Components/NewPost"
import Home from "./Components/Home"
import Details from "./Components/Details"

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path='/new-post' element={<NewPost />}/>
        <Route path="/full-story/:id" element={<Details />}/>
      </Routes>
    </div>
  )
}

export default App