const Details = () => {
  return (
    <div className="min-h-screen bg-[#f8f7f4] text-[#202020]">
      <main className="max-w-7xl mx-auto px-5 sm:px-10 py-10 md:py-16">
        <div className="">

          <div className="flex items-center gap-3 mb-8">
            <span className="text-xs uppercase tracking-[0.3em] font-bold">
              Technology
            </span>
            <span className="w-10 h-px bg-gray-400"></span>
            <span className="text-xs text-gray-500 tracking-widest">
              Opinion
            </span>
          </div>

          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-[82px] leading-[1.05] tracking-tight font-medium">
            The Argument for Letting AI Burn It All Down.
          </h1>

          <p className="mt-8 text-lg sm:text-xl md:text-2xl text-gray-500 font-light leading-relaxed max-w-3xl">
            A new perspective on artificial intelligence, creative freedom, and
            the future of human imagination.
          </p>

          <div className="flex flex-wrap items-center justify-between gap-5 mt-12 py-7 border-y border-gray-300">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center font-serif text-xl">
                S
              </div>

              <div>
                <p className="font-semibold text-sm">Shivam Mohan</p>
                <p className="text-xs text-gray-500 mt-1">Writer & Developer</p>
              </div>
            </div>

            <div className="flex flex-col sm:items-end gap-1">
              <span className="text-xs text-gray-500 tracking-widest uppercase">
                Published
              </span>
              <span className="text-sm font-medium">
                December 01, 2026 · 02:45 PM
              </span>
            </div>
          </div>
        </div>

        <div className="mt-12 md:mt-16">
          <img
            className="w-full h-[300px] sm:h-[450px] md:h-[600px] object-cover rounded-xl"
            src="https://media.wired.com/photos/68e83fefb02e55ff56b21b54/3:2/w_2240,c_limit/WIRED-AI-as_Normal_Blue_2.jpg"
            alt="Artificial Intelligence"
          />

          <p className="text-xs text-gray-500 mt-4 text-right italic">
            Exploring the evolving relationship between humans and AI.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_250px] gap-12 lg:gap-20 mt-16">

          <article className="max-w-3xl mx-auto lg:mx-0">
            <p className="text-xl md:text-2xl leading-[1.8] font-serif text-gray-800 first-letter:text-6xl first-letter:float-left first-letter:mr-3 first-letter:mt-2 first-letter:font-bold first-letter:leading-none">
              Artificial intelligence is no longer a distant possibility. It is
              becoming part of our everyday lives, changing how we work, think,
              create, and communicate. But perhaps the real question is not
              whether AI will change the world, but how willing we are to let
              it.
            </p>

            <p className="text-lg leading-[2] text-gray-700 mt-8">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Itaque
              alias esse modi quod sint, repellendus voluptatem dolore aut in
              soluta impedit aliquam tempora maxime! Debitis fuga quibusdam
              asperiores beatae nulla.
            </p>

            <h2 className="font-serif text-3xl md:text-4xl mt-14 mb-6">
              The Beginning of Something New
            </h2>

            <p className="text-lg leading-[2] text-gray-700">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Magni
              labore eius, ducimus dolore dolorum nobis laudantium quas! A porro
              molestias repellat libero odio, quos, quisquam veritatis, qui
              perspiciatis eos quibusdam.
            </p>

            <blockquote className="border-l-4 border-black pl-7 my-12 py-3">
              <p className="font-serif text-2xl md:text-3xl italic leading-relaxed">
                "Technology should not replace imagination. It should give
                imagination a bigger playground."
              </p>
            </blockquote>

            <h2 className="font-serif text-3xl md:text-4xl mt-14 mb-6">
              What Comes Next?
            </h2>

            <p className="text-lg leading-[2] text-gray-700">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit,
              excepturi natus! Ipsam distinctio quia beatae id harum quo ad
              magni amet dicta unde quam, natus dolorum, omnis temporibus
              placeat.
            </p>

            <p className="text-lg leading-[2] text-gray-700 mt-8">
              The future is not something we simply wait for. It is something we
              build through our decisions, creativity, and willingness to
              explore new possibilities.
            </p>

            <div className="flex flex-wrap gap-3 mt-14 pt-8 border-t border-gray-300">
              {[
                "Artificial Intelligence",
                "Technology",
                "Future",
                "Opinion",
              ].map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-2 rounded-full border border-gray-300 text-xs text-gray-600 hover:bg-black hover:text-white transition cursor-pointer"
                >
                  #{tag}
                </span>
              ))}
            </div>

            <div className="mt-14 bg-white border border-gray-200 rounded-2xl p-7 sm:p-9">
              <p className="text-xs uppercase tracking-[0.25em] text-gray-400 mb-5">
                Written by
              </p>

              <div className="flex items-center gap-5">
                <div className="w-16 h-16 rounded-full bg-black text-white flex items-center justify-center text-2xl font-serif">
                  S
                </div>

                <div>
                  <h3 className="font-serif text-2xl">Shivam Mohan</h3>
                  <p className="text-sm text-gray-500 mt-1">
                    Exploring technology, development and ideas.
                  </p>
                </div>
              </div>
            </div>
          </article>

          <aside className="hidden lg:block">
            <div className="sticky top-12 space-y-10">
              <div>
                <h3 className="text-xs uppercase tracking-[0.25em] text-gray-400 font-bold mb-5">
                  In this article
                </h3>

                <div className="border-l border-gray-300 space-y-4 text-sm text-gray-500">
                  <p className="pl-4 border-l-2 border-black text-black">
                    Introduction
                  </p>
                  <p className="pl-4 hover:text-black cursor-pointer">
                    The Beginning
                  </p>
                  <p className="pl-4 hover:text-black cursor-pointer">
                    What Comes Next?
                  </p>
                </div>
              </div>

              <div className="border-t border-gray-300 pt-7">
                <h3 className="text-xs uppercase tracking-[0.25em] text-gray-400 font-bold mb-5">
                  Share Article
                </h3>

                <div className="flex gap-3">
                  <button
                    onClick={() =>
                      navigator.clipboard.writeText(window.location.href)
                    }
                    className="border border-gray-300 rounded-full px-4 py-2 text-xs hover:bg-black hover:text-white transition"
                  >
                    Copy Link
                  </button>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
};

export default Details;
