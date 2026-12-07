import { MdKeyboardArrowLeft } from "react-icons/md";
import { Link } from "react-router";

const Details = () => {
  return (
    <div className="bg-gray-50 ">
      <main className="px-[10%] py-8">
        <div className="">

          <div className="flex items-center gap-3 mb-6 flex justify-between">
            <span className="text-lg uppercase tracking-[0.45em] font-bold">Technology</span>
            <Link to="/" className="border border-gray-300 font-semibold rounded-full px-4 py-3 text-sm hover:bg-black hover:text-white tracking-[0.15rem] transition flex items-center gap-2"><MdKeyboardArrowLeft className="text-xl"/>Back to Home page</Link>
          </div>

          <h1 className="font-serif text-4xl text-[82px] leading-[1.05] tracking-tight font-medium">The Argument for Letting AI Burn It All Down.</h1>

          <p className="mt-8 text-lg text-gray-500 font-light">A new perspective on artificial intelligence, creative freedom, and the future of human imagination.</p>
        </div>

        <div className="mt-12 ">
          <img className="w-full h-[550px] rounded-xl" src="https://media.wired.com/photos/68e83fefb02e55ff56b21b54/3:2/w_2240,c_limit/WIRED-AI-as_Normal_Blue_2.jpg" alt="Artificial Intelligence"/>
          <p className="text-xs text-gray-500 mt-4 tracking-wider text-right italic">Exploring the evolving relationship between humans and AI.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_250px] gap-12 lg:gap-20 mt-16">

          <article className="w-5/6">
            <p className="text-2xl leading-[1.8] font-serif text-gray-800 "><span  className="text-4xl font-black">A</span>rtificial intelligence is no longer a distant possibility. It is becoming part of our everyday lives, changing how we work, think, create, and communicate. But perhaps the real question is not whether AI will change the world, but how willing we are to let it.</p>

            <p className="text-lg leading-[2] text-gray-700 mt-8">Lorem ipsum dolor sit amet consectetur adipisicing elit. Itaque alias esse modi quod sint, repellendus voluptatem dolore aut in soluta impedit aliquam tempora maxime! Debitis fuga quibusdam asperiores beatae nulla.</p>

            <h2 className="font-serif text-4xl mt-14 mb-6">The Beginning of Something New</h2>

            <p className="text-lg leading-[2] text-gray-700">Lorem ipsum dolor sit amet consectetur adipisicing elit. Magni labore eius, ducimus dolore dolorum nobis laudantium quas! A porro molestias repellat libero odio, quos, quisquam veritatis, qui perspiciatis eos quibusdam.</p>

            <div className="border-l-4 border-black pl-7 my-12 py-3">
              <p className="font-serif text-3xl italic">"Technology should not replace imagination. It should give imagination a bigger playground."</p>
            </div>

            <h2 className="font-serif text-4xl mt-14 mb-6">What Comes Next?</h2>

            <p className="text-lg leading-[2] text-gray-700">Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit, excepturi natus! Ipsam distinctio quia beatae id harum quo ad magni amet dicta unde quam, natus dolorum, omnis temporibus placeat.</p>

            <p className="text-lg leading-[2] text-gray-700 mt-8">The future is not something we simply wait for. It is something we build through our decisions, creativity, and willingness to explore new possibilities.</p>

          </article>


          <aside className="">
            <div className="sticky top-12 space-y-10">
              <div>
                <h3 className="text-xs uppercase tracking-widest text-gray-400 font-bold mb-5">In this article</h3>

                <div className="border-l border-gray-300 space-y-5 text-sm text-gray-500">
                  <p className="pl-4 border-l-2 border-black text-black">Introduction</p>
                  <p className="pl-4 ">The Beginning</p>
                  <p className="pl-4 ">What Comes Next?</p>
                </div>
              </div>

              <div className="border-t border-gray-300 pt-7">
                <h3 className="text-xs uppercase tracking-widest text-gray-400 font-bold mb-5">Share Article</h3>

                <div className="flex gap-3">
                  <button className="border border-gray-300 font-semibold rounded-full px-4 py-2 text-xs hover:bg-black hover:text-white transition">Copy Link</button>
                </div>

              </div>
            </div>
          </aside>
        </div>
      </main>

      <div className="flex justify-center pb-20">
        <div className="bg-white border border-gray-200 rounded-2xl p-7 w-[85%] ">
          <p className="text-xs uppercase tracking-[0.35em] text-gray-400 mb-5">Posted by</p>

          <div className="flex items-center justify-between gap-5">
            <div className="flex gap-6">
              <div className="w-16 h-16 rounded-full bg-black text-white flex items-center justify-center text-2xl font-serif">S</div>

              <div>
                <h3 className="font-serif text-2xl">Shivam Mohan</h3>
                <p className="text-sm text-gray-500 mt-1">Exploring technology, development and ideas.</p>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-sm text-right text-gray-500 tracking-[0.45em] uppercase">
                Published
              </span>
              <span className="text-md font-medium ">
                December 01, 2026 · 02:45 PM
              </span>
            </div>
          </div>
          
        </div>
      </div>

    </div>
  )
}

export default Details;
