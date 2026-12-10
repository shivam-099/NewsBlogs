import { useState } from "react"
import Form from "./Form"
import NewPostHeader from "./NewPostHeader"

const NewPost = () => {
  
  const[refresh, setRefresh] = useState(false)
  const handleSaveBlogs = (title, author, genre, short_description, content, image) => {

    const formData = new FormData();
    formData.append("title",title);
    formData.append("author",author);
    formData.append("genre",genre);
    formData.append("short_description",short_description);
    formData.append("content",content);
    formData.append("image",image);

      fetch("http://127.0.0.1:8000/api/news/",{
      method:"POST",
      body:formData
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