import React, { useEffect, useState, useRef } from "react";

function CountDown() {
  const [target, setTarget] = useState(null);
  const [diff, setDiff] = useState(0);
  const id = useRef(null);

  const handleSubmit = () => {
    if(target ==null){
        return;
    }
    id.current = setInterval(() => {
        setDiff(new Date(target) - new Date());
      }, 1000);
  };

  useEffect(() => {
    if (diff <= 0) {
      clearInterval(id.current);
    }
  }, [diff]);

  const getDays =() =>{
    return Math.floor(diff/(1000 *60*60*24))
  }
  const getHours =() =>{
    const hoursInMs = diff%(1000 *60*60*24)
    return Math.floor(hoursInMs/(1000 * 60 * 60 ))
  }
 
   const getMin =() =>{
    const min = diff %(1000 *60*60)
    return Math.floor(min/(1000 * 60 ))
  }
   const getSec =() =>{
    const sec = diff %(1000 *60)
    return Math.floor(sec/(1000 ))
  }
  return (
    <div className="h-screen bg-[#f7f7f5] w-full flex flex-col  gap-6 py-12 px-12  items-center ">
      <h1 className="text-5xl tracking-wider italic font-bold text-center">
        {" "}
        CountDown Timer App
      </h1>
      <div className="flex gap-4 my-12">
        <input
          type="datetime-local"
          onChange={(e) => setTarget(e.target.value)}
          className="py-2  px-6 border"
        />
        <button
          onClick={handleSubmit}
          className="bg-black text-white  shadow-lg font-semibold rounded-xl px-4 py-2"
        >
          Start
        </button>
      </div>
      {/* <span>{diff}</span> */}
      <div
        className="bg-blue-800/60 rounded-xl px-8 shadow-lg 
        flex items-center text-black
         font-semibold flex-1 h-max"
      >
        <ul className="flex flex-1 space-between items-center ">
          <li className="flex flex-col gap-2">
            <span className="text-[30px] mr-16">{getDays()}</span>Days
          </li>
          <li className="flex flex-col gap-2">
            <span className="text-[30px] mr-16">{getHours()}</span>Hours
          </li>
          <li className="flex flex-col gap-2">
            <span className="text-[30px] mr-16">{getMin()}</span>Minutes
          </li>
          <li className="flex flex-col gap-2">
            <span className="text-[30px] mr-16">{getSec()}</span>Seconds
          </li>
        </ul>
      </div>
    </div>
  );
}

export default CountDown;
