import { Link, useParams } from "react-router-dom";
import useGetOneProduct from "../hooks/useGetOneProduct";
function ProductDetail() {
       const route = useParams()
       const {data,isLoading} = useGetOneProduct(route.id)
  return (
    <>
     {
            isLoading == true && (
            <div className="flex items-center justify-center my-10">
                  <div className="flex items-center gap-1">
                     <div className="border-gray-300 h-8 w-8 rounded-full border-4 border-t-gray-600 animate-spin"></div>
                      <p>Loading...</p>
                  </div>
            </div>
            )
           }

           {
            isLoading == false &&(
          <div>
       
             <div className="bg-gray-200 w-full py-2">
        <div className="max-w-[90%] lg:max-w-5xl mx-auto flex items-center text-sm">
          <Link to="/">Home</Link>
          <span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-4"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m8.25 4.5 7.5 7.5-7.5 7.5"
              />
            </svg>
          </span>
          <Link to="/products">Products</Link>
          <span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-4"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m8.25 4.5 7.5 7.5-7.5 7.5"
              />
            </svg>
          </span>
          <span className="font-semibold">Men's cloth</span>
        </div>
             </div>

             <div className="my-10 max-w-[90%] lg:max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
          <div className="p-1 border border-gray-300">
            <img
              className="w-full h-full object-cover"
              src={data.image}
              alt=""
            />
          </div>
          <div>
            <h3 className="text-lg uppercase">Men cloth </h3>
            <h1 className="text-3xl font-bold">{data.title}</h1>
            <h1 className="text-2xl font-bold text-red-500 mt-2">${data.price}</h1>
            <div className="flex items-center gap-4 my-8">
              <div className="border border-gray-300 w-32 py-2 flex items-center justify-evenly">
                <button>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="size-4"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 12h14"
                    />
                  </svg>
                </button>
                <button>1</button>
                <button>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="size-4"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 4.5v15m7.5-7.5h-15"
                    />
                  </svg>
                </button>
              </div>
              <button className="bg-[#171717] px-8 py-2 text-white">
                Add to cart
              </button>
              <button className="bg-yellow-600  px-8 py-2 text-white hover:bg-amber-500">
                Pay now
              </button>
            </div>
            <hr className="border-gray-300" />
            <p className="text-justify mt-4 text-gray-600">
               ${data.description}
            </p>
          </div>
        </div>
             </div>
          </div>
            )
           }

     
    </>
  );
}

export default ProductDetail;
