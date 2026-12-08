const Form = () => {
  return (
    <div className="bg-white rounded-3xl px-10 py-12 shadow border flex flex-col gap-4 ">

        <div className="flex gap-10">
            <div className="flex-1 flex flex-col gap-10">
                <div className="flex flex-col gap-4">
                    <label className="font-semibold text-gray-700 tracking-wide " htmlFor="">Post Title*</label>
                    <input className="border outline-none px-4 py-4 text-slate-700 font-medium rounded-lg" type="text" />
                </div>

                <div className="flex flex-col gap-4">
                    <label className="font-semibold text-gray-700 tracking-wide " htmlFor="">Author*</label>
                    <input className="border outline-none px-4 py-4 text-slate-700 font-medium rounded-lg" type="text" />
                </div>

                <div className="flex flex-col gap-2">
                    <label className="font-semibold text-gray-700 tracking-wide " htmlFor="">Content*</label>
                    <textarea rows={5} className="border outline-none text-slate-700 font-medium px-4 py-3 rounded-lg" type="text" />
                </div>
            </div>

            <div className="flex-1 flex flex-col gap-7">
                <div className="flex flex-col gap-4">
                    <label className="font-semibold text-gray-700 tracking-wide " htmlFor="">Genre*</label>
                    <input className="border outline-none px-4 py-4 text-slate-700 font-medium rounded-lg" type="text" />
                </div>
                

                <div className="flex flex-col gap-4">
                    <label className="font-semibold text-gray-700 tracking-wide " htmlFor="">Short Description*</label>
                    <textarea rows={3} className="border outline-none px-4 py-4 text-slate-700 font-medium rounded-lg" type="text" />
                </div>

                <div className="flex flex-col gap-2">
                    <label className="font-semibold text-gray-700 tracking-wide " htmlFor="">Content Image*</label>
                    <input className="border outline-none px-4 py-3 rounded-lg" type="file" />
                </div>
                <div className="">
                    <button className="font-semibold text-gray-100 bg-gray-800 w-full py-3 rounded-lg font-serif tracking-widest hover:bg-gray-900">Post Blog</button>
                </div>
            </div>
        </div>

    </div>
  )
}

export default Form