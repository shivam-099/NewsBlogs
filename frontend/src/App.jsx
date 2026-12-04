import { Route, Routes } from "react-router"
import NewPost from "./Components/NewPost"
import Home from "./Components/Home"

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path='/new-post' element={<NewPost />}/>
      </Routes>
    </div>
  )
}

export default App