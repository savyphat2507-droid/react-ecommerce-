
function Contact() {
  return (
    <div className="max-w-[90%] lg:max-w-3xl mx-auto my-10">
       <form action="" className="w-full shadow-sm p-4">
             <h2 className="text-center font-bold text-3xl">Contact Us</h2>
             <div className="mb-3">
                <label>Name <span className="text-red-600">*</span></label>
                <input type="text" className="w-full p-2 border border-gray-200" placeholder="Enter your name" />
             </div>
             <div className="mb-3">
                <label>Phone <span className="text-red-600">*</span></label>
                <input type="text" className="w-full p-2 border border-gray-200" placeholder="Enter your phone number" />
             </div>
             <div className="mb-3">
                <label>Message <span className="text-red-600">*</span></label>
                <textarea type="text" className="w-full p-2 border border-gray-200" placeholder="Enter your description here">

                </textarea>
             </div>
             <div className="flex justify-end">
                  <button type="submit" className="bg-[#171717] text-white px-8 py-2">Submit</button>
             </div>
           
       </form>
    </div>
  )
}

export default Contact