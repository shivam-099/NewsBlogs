import Form from "./Form"
import NewPostHeader from "./NewPostHeader"

const NewPost = () => {
  return (
    <div className="p-7 bg-slate-50/40 h-screen">
        <NewPostHeader />
        <div className="px-7 py-7 ">
            <Form />
        </div>
    </div>
  )
}

export default NewPost