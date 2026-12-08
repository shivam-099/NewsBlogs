import { Link } from "react-router"
import { IoIosArrowRoundBack } from "react-icons/io";


const NewPostHeader = () => {
  return (
    <div>
      <div className="w-full border-b border-gray-300 px-12 py-6 flex flex-wrap justify-between items-center gap-5">
        <div>
          <span className="text-xs uppercase tracking-[0.3em] font-semibold text-[#963F2D]">Your Writing Space</span>
          <h1 className="text-6xl font-serif font-semibold text-[#202020] mt-2">Add New Blog Post<span className="text-[#963F2D]">.</span></h1>
        </div>

        <Link className="group flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-[#963F2D] transition-colors duration-300" to="/">
          <IoIosArrowRoundBack className="text-2xl group-hover:-translate-x-1 transition-transform duration-300" />
          <span className="uppercase tracking-[0.15em] text-xs">Back to Home</span>
        </Link>

      </div>
    </div>
  )
}

export default NewPostHeader