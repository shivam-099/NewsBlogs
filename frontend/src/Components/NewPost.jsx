import { useState } from "react"
import Form from "./Form"
import NewPostHeader from "./NewPostHeader"

const NewPost = () => {
  
  const[refresh, setRefresh] = useState(false)
  const handleSaveBlogs = (title, author, genre, short_description, content, image) => {
      fetch("http://127.0.0.1:8000/api/news/",{
      method:"POST",
      body:JSON.stringify({title, author, genre, short_description, content}),
      headers: {
        "Content-Type" : "application/json"
      }
    }).then(resp => resp.json()).then(resp => setRefresh(!refresh))
    }

  return (
    <div className="p-7 bg-slate-50/40 h-screen">
        <NewPostHeader />
        <div className="px-7 py-7 ">
          <Form onSave={handleSaveBlogs}/>
        </div>
    </div>
  )
}

export default NewPost