import { IoMdAdd } from "react-icons/io";
import { LuFacebook } from "react-icons/lu";
import { FaXTwitter } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa";
import { PiTiktokLogo } from "react-icons/pi";
import { Link } from "react-router";

const Navbar = () => {
  return (
    <div className="font-sans flex justify-between px-[10%] border border-b h-16">
        
      <div className="flex item-center py-4">
        <Link to="/new-post" className="group relative flex items-center gap-2 px-4 py-2  transition-all duration-300">
          <IoMdAdd className="text-lg group-hover:rotate-90 transition-transform duration-300" />
          <span className="text-xs uppercase tracking-[0.18em] font-semibold">New Post</span>
        </Link>
      </div>

        <nav className="uppercase flex items-center gap-8 font-semibold text-md text-gray-800">
            <a className="text-[#963F2D]" href="">Home</a>
            <a className="hover:text-[#963F2D]" href="">Lifestyle</a>
            <a className="hover:text-[#963F2D]" href="">fashion</a>
            <a className="hover:text-[#963F2D]" href="">travel</a>
            <a className="hover:text-[#963F2D]" href="">foods</a>
            <a className="hover:text-[#963F2D]" href="">sports</a>
        </nav>
        <nav className="flex items-center gap-3">
            <a href=""><LuFacebook /></a>
            <a href=""><FaXTwitter /></a>
            <a href=""><FaInstagram /></a>
            <a href=""><PiTiktokLogo /></a>
        </nav>
    </div>
  )
}

export default Navbar