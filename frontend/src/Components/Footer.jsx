import { FaGithub } from "react-icons/fa";
import { Link } from "react-router";

const Footer = () => {
  return (

    <footer className="h-[350px] flex border-t flex-col justify-end text-gray-600 body-font">
        <div className="container px-5 mx-auto">
            <div className="flex justify-between px-20">
            <div className="lg:w-1/4 md:w-1/2 flex flex-col justify-end w-full px-4">
                <h2 className="title-font font-medium text-gray-900 tracking-widest text-sm mb-3">LINKS</h2>
                <nav className="list-none mb-10">
                    <li>
                        <Link to="/new-post" className="group relative flex items-center gap-2 transition-all duration-300">
                            <span className="text-xs uppercase tracking-[0.18em] font-semibold">New Post</span>
                        </Link>
                    </li>
                </nav>
            </div>
            
            <div className="w-1/3 px-4">
                <h2 className="title-font font-medium text-gray-900 tracking-widest text-sm mb-3">SUBSCRIBE US</h2>
                <div className="flex gap-4">
                    <div className="relative w-96">
                        <input type="text" id="" name="" placeholder="Enter your Email" className="w-full bg-gray-100 bg-opacity-50 rounded border border-gray-300 focus:bg-transparent focus:ring-2 focus:ring-indigo-200 focus:border-indigo-500 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"/>
                    </div>
                    <button className="lg:mt-2 xl:mt-0 flex-shrink-0 inline-flex text-white bg-[#963F2A] border-0 py-2 px-6 focus:outline-none rounded">Button</button>
                </div>
                <p className="text-gray-500 text-sm mt-2 tracking-wider text-left">Subscribe our News pack</p>
            </div>
            </div>
        </div>
        <div className="bg-gray-100 mt-7 px-[5%]">
            <div className="container px-5 py-6 mx-auto flex items-center sm:flex-row flex-col">
                <a className="flex title-font font-medium items-center md:justify-start justify-center text-gray-900">
                    <img src="favicon.svg" className="h-9 w-9 shadow m-2 p-1 rounded-full" alt="" />
                    <span className="ml-1 text-xl tracking-wider font-serif font-semibold">NewsBlogs</span>
                </a>
                <p className="text-sm text-gray-500 font-serif sm:ml-6 sm:mt-0 mt-4 tracking-wider">© 2026 NewsBlogs —
                    <a href="" className="text-gray-600 ml-1 ">@shivam-099</a>
                </p>
                <span className="inline-flex sm:ml-auto sm:mt-0 mt-4 justify-center sm:justify-start">
                    <a className="text-gray-500"><FaGithub className="text-xl" /></a>
                    <a className="ml-3 text-gray-500">
                    <svg fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" className="w-5 h-5" viewBox="0 0 24 24">
                        <rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect>
                        <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01"></path>
                    </svg>
                    </a>
                    <a className="ml-3 text-gray-500">
                    <svg fill="currentColor" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="0" className="w-5 h-5" viewBox="0 0 24 24">
                        <path stroke="none" d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"></path>
                        <circle cx="4" cy="4" r="2" stroke="none"></circle>
                    </svg>
                    </a>
                </span>
            </div>
        </div>
        </footer>

  )
}

export default Footer