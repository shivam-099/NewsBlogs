import { useEffect, useState } from "react"
import Header from "./Components/Header"
import Navbar from "./Components/Navbar"
import Post from "./Components/Post"
import Post1 from "./Components/Post1"

const App = () => {

  const[news, setNews] = useState([]);
  const[refresh, setRefresh] = useState(false)
  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/news/")
    .then((resp) => resp.json())
    .then((resp) => setNews(resp));
  },[refresh])

  return (
    <div>
      <Header />
      <Navbar />
      <div className="flex flex-col items-center justify-center ">
        <Post1 />
        <Post data = {news}/>
      </div>
    </div>
  )
}

export default App