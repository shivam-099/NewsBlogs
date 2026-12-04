import { IoMdAdd } from "react-icons/io";
import { LuFacebook } from "react-icons/lu";
import { FaXTwitter } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa";
import { PiTiktokLogo } from "react-icons/pi";
import { Link } from "react-router";

const Navbar = () => {
  return (
    <div className="font-sans flex justify-between px-[10%] border border-b h-16">
        <Link to="/new-post" className="uppercase flex items-center gap-1 text-gray-600 font-semibold"><IoMdAdd className="text-lg" /><span className="text-sm">NewPost</span></Link>
        <nav className="uppercase flex items-center gap-8 font-semibold text-md text-gray-800">
            <a className="text-[#963F2D]" href="">Home</a>
            <a href="">Lifestyle</a>
            <a href="">fashion</a>
            <a href="">travel</a>
            <a href="">foods</a>
            <a href="">sports</a>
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