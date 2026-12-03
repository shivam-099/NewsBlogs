import Header from "./Components/Header"
import Navbar from "./Components/Navbar"
import Post from "./Components/Post"

const App = () => {
  return (
    <div>
      <Header />
      <Navbar />
      <div className="flex items-center justify-center ">
        <Post />
      </div>
    </div>
  )
}

export default App