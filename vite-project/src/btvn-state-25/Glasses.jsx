import React, { useState } from "react";
// dataGlasses là tên alias
import dataGlasses from "./dataGlasses.json";

const Glasses = () => {
  const [glass, setGlass] = useState(null);
  return (
    <div>
      {/* header với title glasses component */}
      <div className="bg-gray-500 flex justify-center p-4">
        <h2 className="text-white text-2xl font-bold">
          Try glasses app online
        </h2>
      </div>
      <div className='bg-[url("/glassesImage/background.jpg")] min-h-screen bg-cover'>
        {/* background image */}
        {/* 2 model */}
        <div className="flex justify-between px-36">
          <img className="w-80" src="/glassesImage/model.jpg" alt="" />
          <div className="relative">
            <img className="w-80" src="/glassesImage/model.jpg" alt="" />
            <img
              className="absolute top-[95px] left-[85px] w-[150px] opacity-70"
              src={glass ? glass.url : ""}
              alt=""
            />
            <div className="absolute bottom-0 bg-amber-500 opacity-65 text-white">
              <h3 className="mb-3">{glass ? glass.name : ""}</h3>
              <p>{glass ? glass.desc : ""}</p>
            </div>
          </div>
        </div>

        {/* render list kính => map */}
        <div className="bg-white w-[700px] grid grid-cols-6 gap-4 p-6 mx-auto mt-4 border-2 rounded-2xl shadow-lg">
          {dataGlasses.map((glass) => (
            <div
              key={glass.id}
              onClick={() => setGlass(glass)}
              className="border rounded-2xl p-3 flex items-center justify-center cursor-pointer shadow-md"
            >
              <img className="w-14" src={glass.url} alt={glass.name} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Glasses;
