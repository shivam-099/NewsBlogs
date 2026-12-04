import { Link } from "react-router"
import { IoIosArrowRoundBack } from "react-icons/io";


const NewPostHeader = () => {
  return (
    <div>
        <div className="w-full border-b px-10 flex justify-between items-center ">
            <h1 className="text-5xl font-serif font-black py-5">Add New Blog Post</h1>
            <Link className="flex items-center gap-2 bg-gray-50 px-4 py-2 rounded hover:bg-gray-100 text-gray-700" to="/"><IoIosArrowRoundBack />Back to home</Link>
        </div>
    </div>
  )
}

export default NewPostHeader