import { FiSearch } from "react-icons/fi";
import { FaUserCircle } from "react-icons/fa";

const Header = () => {
  return (
    <div className="h-24 flex items-center justify-between px-[10%] border border-b">
        <FiSearch className="text-xl" />
        <h1 className="text-5xl tracking-[0.25rem] font-serif font-[950]">NewsBlog.</h1>
        <FaUserCircle className="text-[#963F2D] text-2xl" />
    </div>
  )
}

export default Header