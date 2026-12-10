import { useState } from "react";
import { IoIosArrowRoundForward } from "react-icons/io";

const Form = ({onSave}) => {

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [genre, setGenre] = useState("");
  const [short_description, setShort_description] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);

  const clearForm = () => {
    setTitle("");
    setAuthor("");
    setGenre("");
    setShort_description("");
    setContent("");
    setImage(null);
  }

  const handleSaveNews = () => {
    try{
      onSave(title, author, genre, short_description, content, image);
      alert("save done.");
      // window.location.reload();
      clearForm();
    }
    catch (err) {
      alert("something went wrong !")
    }
  }
  
  return (

    <div className="px-10">
      <div className="bg-white border border-gray-200 rounded-xl py-16 px-20">
        <div className="flex justify-between">
          <div className="w-5/12 flex flex-col gap-8">

            <div className="flex flex-col gap-3">
              <label className="text-xs uppercase tracking-[0.18em] font-bold text-gray-700">
                Post Title <span className="text-[#963F2D]">*</span>
              </label>

              <input type="text" id="title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Give your story a title..." className=" border-b border-gray-300 bg-transparent px-2 py-4 text-gray-800 outline-none focus:border-[#963F2D] transition placeholder:text-gray-400"/>
            </div>

            <div className="flex flex-col gap-3">
              <label className="text-xs uppercase tracking-[0.18em] font-bold text-gray-700">
                Author <span className="text-[#963F2D]">*</span>
              </label>

              <input type="text" id="author" value={author} onChange={(e) => setAuthor(e.target.value)} placeholder="Enter author name" className="border-b border-gray-300 bg-transparent px-2 py-4 text-gray-800 outline-none focus:border-[#963F2D] transition placeholder:text-gray-400"/>
            </div>

            <div className="flex flex-col gap-3">
              <label className="text-xs uppercase tracking-[0.18em] font-bold text-gray-700">
                Article Content <span className="text-[#963F2D]">*</span>
              </label>

              <textarea rows={7} id="content" value={content} onChange={(e) => setContent(e.target.value)} placeholder="Start writing your story here..." className=" border border-gray-200 rounded-lg  p-4 text-gray-800 outline-none focus:border-[#963F2D] transition leading-7 placeholder:text-gray-400"/>
            </div>

          </div>

          <div className="w-5/12 flex flex-col gap-8">
            <div className="flex flex-col gap-3">
              <label className="text-xs uppercase tracking-[0.18em] font-bold text-gray-700">
                Genre <span className="text-[#963F2D]">*</span>
              </label>

              <input type="text" id="genre" value={genre} onChange={(e) => setGenre(e.target.value)} placeholder="e.g. Technology, Lifestyle, Travel" className=" border-b border-gray-300 bg-transparent px-2 py-4 text-gray-800 outline-none focus:border-[#963F2D] transition placeholder:text-gray-400"/>
            </div>

            <div className="flex flex-col gap-3">
              <label className="text-xs uppercase tracking-[0.18em] font-bold text-gray-700">
                Short Description <span className="text-[#963F2D]">*</span>
              </label>

              <textarea rows={6} id="short_description" value={short_description} onChange={(e) => setShort_description(e.target.value)} placeholder="Write a brief introduction to your article..." className=" border border-gray-200 rounded-lg p-4 text-gray-800 outline-none focus:border-[#963F2D] transition leading-7 placeholder:text-gray-400"/>
            </div>

            <div className="flex flex-col gap-3">
              <label className="text-xs uppercase tracking-[0.18em] font-bold text-gray-700">
                Featured Image <span className="text-[#963F2D]">*</span>
              </label>

              <div className="border rounded-lg py-4 px-10 ">
                <input id="image" className="w-fit cursor-pointer" onChange={(e) => setImage(e.target.files[0])} type="file" accept="image/*" />
     
              </div>
            </div>
          </div>
        </div>

        <button onClick={handleSaveNews} type="button" className=" group flex items-center justify-center gap-3 w-full bg-[#963F2D] text-white py-4 rounded-lg font-semibold uppercase text-xs tracking-[0.2em] hover:bg-[#783021] transition duration-300 mt-10">Publish Article<IoIosArrowRoundForward className="text-2xl group-hover:translate-x-2 transition-transform duration-300" />
        </button>

      </div>
    </div>
  );
};

export default Form;
