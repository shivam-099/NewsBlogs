import { useEffect, useState } from "react"
import Header from "./Header";
import Navbar from "./Navbar";
import Post from "./Post";
import Post1 from "./Post1";
import Footer from "./Footer";

const Home = () => {

  const[news, setNews] = useState([]);
  const[refresh, setRefresh] = useState(false)
  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/news/")
    .then((resp) => resp.json())
    .then((resp) => setNews(resp));
  },[refresh])

  return (
    <>
    <Header />
    <Navbar />
    <div className="flex flex-col items-center">
        {/* <Post1 /> */}
        <Post data={news}/>
    </div>
    <Footer />
    </>
  )
}

export default Home