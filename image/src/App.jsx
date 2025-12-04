import React, { useEffect, useState } from 'react'

const API_KEY = "ewbfBEb7B9qFaBbB4zR4UXRPH7cuHtwq9JbfLWSr3teHMqIChT51pqsQ";

// const API = "https://api.pexels.com/v1/search?query=people"

const App = () => {
  const [state, setState] = useState([]);

  console.log(state)

  const option = {
    headers: {
      Authorization: API_KEY,
    },
  };

   useEffect(() => {
  const fetchData = async ()=>{
    const res = await fetch("https://api.pexels.com/v1/search?query=people&page=1&per_page=12",

      option
    );
    const {photos} = await res.json();
    setState(photos)
  };
    fetchData();
   },[])

  return (
    <div>
      <h1 className='text-center text-6xl text-blue-600 font-bold mt-5'>📷Image Gallery</h1>
      <form className='text-center mt-10'>
        <input className='py-3 w-[300px] px-2 border-blue-600 border-2  rounded-l-xl text-white' type='text' name='' id='' />
        <button className='bg-blue-600 py-3 px-13  text-white font-bold rounded-r-xl transition-transform hover:scale-105 duration-300'>Search</button>
      </form>


      <div className='grid grid-cols-4 gap-3 px-5 mt-10'>
        {
          state.map((item, index) => (
            <div key={index} className='p-3 border-2 border-black rounded-2xl'>
              <div className='h-40 w-full '>
                <img src={item.src.original} alt="" className="w-full h-full object-center rounded-xl" />

              </div>
               <button className="bg-blue-600 py-2.5 px-10  text-white font-bold rounded-xl hover:scale-105 duration-300 mt-2">
                Download
              </button>
            </div>
          ))
        }
      </div>
    </div>
  )
}

export default App

