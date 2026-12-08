import { IoIosArrowRoundForward } from "react-icons/io";

const Form = () => {

  return (
    <div className="px-10">
      <div className="bg-white border border-gray-200 rounded-xl py-16 px-20">
        <div className="flex justify-between">
          <div className="w-5/12 flex flex-col gap-8">

            <div className="flex flex-col gap-3">
              <label className="text-xs uppercase tracking-[0.18em] font-bold text-gray-700">
                Post Title <span className="text-[#963F2D]">*</span>
              </label>

              <input type="text" placeholder="Give your story a title..." className=" border-b border-gray-300 bg-transparent px-2 py-4 text-gray-800 outline-none focus:border-[#963F2D] transition placeholder:text-gray-400"/>
            </div>

            <div className="flex flex-col gap-3">
              <label className="text-xs uppercase tracking-[0.18em] font-bold text-gray-700">
                Author <span className="text-[#963F2D]">*</span>
              </label>

              <input type="text" placeholder="Enter author name" className="border-b border-gray-300 bg-transparent px-2 py-4 text-gray-800 outline-none focus:border-[#963F2D] transition placeholder:text-gray-400"/>
            </div>

            <div className="flex flex-col gap-3">
              <label className="text-xs uppercase tracking-[0.18em] font-bold text-gray-700">
                Article Content <span className="text-[#963F2D]">*</span>
              </label>

              <textarea rows={7} placeholder="Start writing your story here..." className=" border border-gray-200 rounded-lg  p-4 text-gray-800 outline-none focus:border-[#963F2D] transition leading-7 placeholder:text-gray-400"/>
            </div>

          </div>

          <div className="w-5/12 flex flex-col gap-8">
            <div className="flex flex-col gap-3">
              <label className="text-xs uppercase tracking-[0.18em] font-bold text-gray-700">
                Genre <span className="text-[#963F2D]">*</span>
              </label>

              <input type="text" placeholder="e.g. Technology, Lifestyle, Travel" className=" border-b border-gray-300 bg-transparent px-2 py-4 text-gray-800 outline-none focus:border-[#963F2D] transition placeholder:text-gray-400"/>
            </div>

            <div className="flex flex-col gap-3">
              <label className="text-xs uppercase tracking-[0.18em] font-bold text-gray-700">
                Short Description <span className="text-[#963F2D]">*</span>
              </label>

              <textarea rows={6} placeholder="Write a brief introduction to your article..." className=" border border-gray-200 rounded-lg p-4 text-gray-800 outline-none focus:border-[#963F2D] transition leading-7 placeholder:text-gray-400"/>
            </div>

            <div className="flex flex-col gap-3">
              <label className="text-xs uppercase tracking-[0.18em] font-bold text-gray-700">
                Featured Image <span className="text-[#963F2D]">*</span>
              </label>

              <div className="border rounded-lg py-4 px-10 cursor-pointer">
                <input type="file" accept="image/*" />
              </div>
            </div>
          </div>
        </div>

        <button type="button" className=" group flex items-center justify-center gap-3 w-full bg-[#963F2D] text-white py-4 rounded-lg font-semibold uppercase text-xs tracking-[0.2em] hover:bg-[#783021] transition duration-300 mt-10">Publish Article<IoIosArrowRoundForward className="text-2xl group-hover:translate-x-2 transition-transform duration-300" />
        </button>

      </div>
    </div>
  );
};

export default Form;
