import { Link } from "react-router"
import { GoArrowUpRight } from "react-icons/go";
import Details from "./Details";

const Post = ({data}) => {

  return (
    <>
    {
      data.map((news,index) => (
        <div key={index} className="w-4/6 border-b">
        <Link to={`/full-news/${news.id}`} element={<Details onDelete={deleteBlog} />} className="w-/12 border-b">
          <div className="flex flex-col py-10 gap-6 ">
            <h4 className="font-serif font-bold text-xl bg-gray-100 px-5 py-3 rounded tracking-[0.25rem] uppercase -mb-2">{news.genre} :</h4>
            <h1 className="text-5xl font-semibold tracking-[0.25rem] uppercase font-serif">{news.title}</h1>
            <div className="flex  justify-between">
              <span className="text-gray-700 text-xs tracking-wider font-semibold px-1">
                {news.publish_at &&
                  new Date(news.publish_at).toLocaleString("en-IN", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: true
                  })
                }
              </span>
              <span className="text-gray-700 text-sm font-playfair tracking-[0.1rem] font-semibold px-1" ><i>- {news.author}</i></span>
            </div>
            <div className="flex items-center justify-center">
              <img className="h-[500px] w-5/6 rounded-lg object-cover" src={news.image} alt="" />
            </div>
            <h2 className="text-xl font-serif tracking-[0.07rem]">{news.short_description} ...</h2>
            
            <div className="flex justify-end items-center gap-2 text-sm tracking-wider uppercase mt-1 px-5">
              
              <span className="flex items-center gap-2 text-[#4B1F16] font-bold  text-lg">Read Full Story<GoArrowUpRight /></span>
            </div>
          </div>
        </Link>
        </div>

      ))
    }
    </>
  )
}

export default Post