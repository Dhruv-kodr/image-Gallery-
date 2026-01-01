import axios from "axios";
import { useEffect, useState } from "react";

const App = () => {


  const [userData, setuserData] = useState([]);
  const [index, setindex] = useState(1);

  const getData =async ()=>{
    const Details =await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=14`)
    setuserData(Details.data);
    console.log(userData);
    
  }

  useEffect(() => {
    getData()
  }, [index]);

  let printUserData = <h2 className="text-gray-300 text-xs absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-semibold">Loding....</h2>

  if(userData.length>0){
    printUserData = userData.map((elem,idx)=>{
     return <div key={idx} className="flex flex-col justify-between card h-50 bg-white rounded overflow-hidden p-2">
        <img className="h-30 w-40 object-cover rounded " src={elem.download_url} alt="" />
        <h4 className="bg-amber-400 px-2 py-1 rounded my-3 text-center text-black ">{elem.author}</h4>
      </div>
    })
  }


  return (
    <>
    
    <div className="h-screen bg-black text-white p-4">
      <h2 className="bg-amber-600 w-fit text-xs px-2 py-1 rounded text-center ">Image gallery</h2>
   <div className="flex flex-wrap h-[80%] justify-center gap-10 my-4 p-4 ">
      {printUserData}
    </div>

      <div className="flex justify-center gap-6 p-4">
      <button
      style={{ opacity: index == 1 ? 0.6 : 1 }}
      onClick={()=>{
        if(index > 1){
          setindex(index-1)
          setuserData([])
        }
      }} className='bg-red-500 text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-semibold'>prev</button>
      {index}
      <button
      onClick={()=>{
        setindex(index+1)
        setuserData([])
      }}
       className='bg-red-500 text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-semibold'>next</button>
      </div>


    </div>
    </>
  );
};

export default App;
