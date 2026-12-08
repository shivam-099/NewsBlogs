import { useEffect, useState } from "react";
import { MdKeyboardArrowLeft } from "react-icons/md";
import { Link, useParams } from "react-router";

const Details = ({data}) => {

  const {id} = useParams();

  const[refresh, setRefresh] = useState(false)
  const[selectedNews, setSelectedNews] = useState([]);
  useEffect(() => {
    fetch(`http://127.0.0.1:8000/api/news/${id}`,{
      method:"GET"
    })
    .then((resp) => resp.json())
    .then((resp) => setSelectedNews(resp));
  },[refresh])

  // const selectedNews = data.find(
  //   (item) => item.id === Number(id)
  // );

  return (
    <div className="bg-gray-50">
      <main className="px-[10%] py-8">
        <div className="px-12">
          <div className="border-b border-gray-300 pb-7">
            <div className="flex flex-wrap items-center justify-between gap-5 mb-5">
              <div className="flex items-center gap-3">
                <span className="w-8 h-px bg-[#963F2D]"></span>
                <span className="text-lg uppercase tracking-[0.3em] font-bold text-[#963F2D]">{selectedNews?.genre}</span>
              </div>

              <Link to="/" className="group flex items-center gap-2 text-xs uppercase tracking-[0.15em] font-semibold text-gray-600 hover:text-[#963F2D] transition-colors duration-300">
                <MdKeyboardArrowLeft className="text-xl group-hover:-translate-x-1 transition-transform" />Back to Home</Link>
            </div>

            <h1 className="font-serif sm:text-6xl md:text-7xl lg:text-[82px] leading-[1.05] tracking-tight font-medium text-[#202020]">{selectedNews?.title}</h1>

            <div className="flex flex-wrap items-center justify-between gap-4 mt-5">
              <span className="text-xs uppercase tracking-[0.2em] text-gray-500">A story worth reading</span>
              <span className="text-sm font-serif italic text-gray-600">By {selectedNews?.author}</span>
            </div>
          </div>

          <div className="my-10">
            <div className="overflow-hidden rounded-xl">
              <img className="w-full h-[300px] sm:h-[420px] md:h-[550px] object-cover hover:scale-[1.02] transition-transform duration-700" src={selectedNews?.image} alt=""/>
            </div>
            <div className="flex justify-between items-center mt-4">
              <span className="text-[10px] uppercase tracking-[0.2em] text-gray-400">Featured Story</span>
            </div>
          </div>

        </div>

        {/* <p className="text-xs text-gray-500 mt-4 tracking-wider text-right italic">Exploring the evolving relationship between humans and AI.</p> */}

        <div className="flex justify-end">
          <p className="w-5/6 text-md text-gray-600 mr-16 mt-4 tracking-wider text-right italic">{selectedNews.short_description}</p>
        </div>

        <div className="flex gap-10 mt-10 ">

          <article className="flex-1">
            <p className="mt-8 text-lg leading-[2] text-gray-700 first-letter:text-4xl first-letter:font-bold first-letter: ">{selectedNews?.content}</p>

            <p className="text-lg leading-[2] text-gray-700 mt-8">Lorem ipsum dolor sit amet consectetur adipisicing elit. Itaque alias esse modi quod sint, repellendus voluptatem dolore aut in soluta impedit aliquam tempora maxime! Debitis fuga quibusdam asperiores beatae nulla.</p>

            <p className="text-lg leading-[2] text-gray-700">Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit, excepturi natus! Ipsam distinctio quia beatae id harum quo ad magni amet dicta unde quam, natus dolorum, omnis temporibus placeat.</p>

            <p className="text-lg leading-[2] text-gray-700 mt-8">The future is not something we simply wait for. It is something we build through our decisions, creativity, and willingness to explore new possibilities.</p>
          </article>

          <nav className="flex-1 ">
            <div className="sticky top-12 space-y-10 px-20">

              <div className="mt-12">
                <h3 className="text-xs uppercase tracking-[0.25em] text-gray-400 font-bold mb-5">In this article</h3>

                <div className="border-l border-gray-300 space-y-4 text-sm text-gray-500">
                  <p className="pl-4 border-l-2 border-black text-black">Introduction</p>
                  <p className="pl-4 hover:text-black cursor-pointer">The Beginning</p>
                  <p className="pl-4 hover:text-black cursor-pointer">What Comes Next?</p>
                </div>
              </div>

              <div className="border-t border-gray-300 pt-7">
                <h3 className="text-xs uppercase tracking-[0.25em] text-gray-400 font-bold mb-5">Share Article</h3>

                <div className="flex gap-3">
                  <button onClick={() => navigator.clipboard.writeText(window.location.href)}
                    className="border border-gray-300 rounded-full px-4 py-2 text-xs hover:bg-black hover:text-white transition duration-300 hover:ease-in">Copy Link</button>
                </div>
              </div>

            </div>

          </nav>
        </div>
      </main>

      <div className="flex justify-center pb-20">
        <div className="bg-white border border-gray-200 rounded-2xl p-7 w-[85%] ">
          <p className="text-xs uppercase tracking-[0.35em] text-gray-400 mb-5">Posted by</p>

          <div className="flex items-center justify-between gap-5">
            <div className="flex gap-6">
              <div className="w-16 h-16 rounded-full bg-black text-white flex items-center justify-center text-2xl font-serif">{selectedNews?.author?.charAt(0).toUpperCase()}</div>

              <div>
                <h3 className="font-serif text-2xl">{selectedNews?.author}</h3>
                <p className="text-sm text-gray-500 mt-1">Exploring technology, development and ideas.</p>
                <button className="text-sm border rounded-full px-3 py-1 mt-2 text-red-500 border-red-300 hover:text-white hover:bg-red-500">Delete this Blog</button>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-sm text-right text-gray-500 tracking-[0.45em] uppercase">
                Published
              </span>
              <span className="text-md font-medium ">
                {selectedNews?.publish_at &&
                  new Date(selectedNews.publish_at).toLocaleString("en-IN", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: true
                  })
                }
              </span>
            </div>
          </div>
          
        </div>
      </div>

    </div>
  )
}

export default Details;
