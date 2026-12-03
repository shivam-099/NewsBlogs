const Post1 = () => {
  return (
    <div className="w-7/12 border-b">
      <div className="flex flex-col py-10 gap-3 ">
        <h4 className="font-serif font-bold tracking-widest text-xl -mb-2">Technology :</h4>
        <h1 className="text-4xl font-semibold font-serif">The Argument for Letting AI Burn It All Down</h1>
        <div className="flex  justify-between">
          <span className="text-gray-700 text-xs tracking-wider font-semibold px-1">02:45:17 Dec 01, 2026</span>
          <span className="text-gray-700 text-sm font-playfair i font-semibold px-1" ><i>- Shivam Mohan</i></span>
        </div>
        <img className="h-96 w-full rounded-lg" src="https://media.wired.com/photos/68e83fefb02e55ff56b21b54/3:2/w_2240,c_limit/WIRED-AI-as_Normal_Blue_2.jpg" alt="" />
        <p className="font-sans text-lg font-semibold text-gray-900 py-2">... Suddenly, and not long ago, our dearest tech industry leaders began to suggest caution. Sam Altman said that AI is in a bubble “for sure,” albeit one formed around “a kernel of truth.” Mark Zuckerberg said an AI bubble “is quite possible,” though “if the models keep on growing in capability year over year and demand keeps growing, then maybe there is no collapse, or something.” Even Eric Schmidt is saying to calm down about artificial general intelligence and focus on competing with China.</p>
      </div>
    </div>
  )
}

export default Post1