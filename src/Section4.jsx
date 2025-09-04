import filter from "../src/assets/filter.png";
import house1 from "../src/assets/house1.png";
import house2 from "../src/assets/house2.png";
import house3 from "../src/assets/house3.png";
import house4 from "../src/assets/house4.png";
import house5 from "../src/assets/house5.png";
import house6 from "../src/assets/house6.png";
import bed from "../src/assets/1bedroom.png";
import bath from "../src/assets/1bath.png";
import sqr from "../src/assets/squareft.png";
import viewdetails from "../src/assets/viewdetails.png";
function Section4(){

return(
    <section id="properties" className="absolute left-0 w-full lg:mt-620 mt-850 text-white bg-gradient-to-t from-black to-gray-800 h-690 md:h-450 md:h-390 lg:h-550 ">
        
<div className="flex flex-col lg:flex-row justify-center gap-10 lg:gap-90 items-center mt-20">
    <div className="grid grid-cols-2 lg:grid-cols-4  gap-4 space-x-15 px-10">
    <button className="border border-2 rounded-xl  w-30 h-12 border-green-700 text-green-700 font-semibold mx-auto">All</button>
     <button className="border border-2 rounded-xl w-30 h-12 border-gray-700  font-semibold mx-auto">1 Bed Room</button>
      <button className="border border-2 rounded-xl w-30 h-12 border-gray-700 font-semibold mx-auto">2 Bed Room</button>
       <button className="border border-2 rounded-xl w-30 h-12 border-gray-700 font-semibold mx-auto">3 Bed Room</button>
       </div>
       <div>
<img src={filter} alt=""  className="mx-auto"/>
       </div>
</div>
<div className="grid lg:grid-cols-2 md:grid-cols-2 md:px-15 grid-cols-1 gap-5 lg:px-40  mt-20 ">
<div className="mx-auto">
<div >
<img src={house1} alt=""  className="w-70 lg:w-132"/>
</div>
<div className="bg-[#5a5a5a] lg:w-132 w-70 h-30 rounded-b-xl ">
<div className="flex items-center gap-10 lg:gap-60 px-6 justify-center  pt-5 ">
    <h1 className="font-semibold text-md">$63,000</h1>
    <button className="w-30 italic rounded-lg text-sm font-semibold h-8 bg-white text-green-700 hover:bg-green-700 hover:text-white transition cursor-pointer">View Details</button>
</div>
<div className=" border-gray-400 mt-5 divide-x divide-gray-400 flex lg:space-x-15  space-x-7 items-center rounded-lg justify-center border w-65 lg:w-100 mx-auto">
    <img src={bed} alt="" className="w-20 lg:w-25" />
    <img src={bath} alt="" className=" w-15 lg:w-20 pr-4"/>
    <img src={sqr} alt="" className="w-10 lg:w-15" />
    </div>
</div>
</div>

<div className="mx-auto">
<div >
<img src={house2} alt=""  className="w-70 lg:w-132"/>
</div>
<div className="bg-[#5a5a5a] lg:w-132 w-70 h-30 rounded-b-xl ">
<div className="flex items-center gap-10 lg:gap-60 px-6 justify-center  pt-5 ">
    <h1 className="font-semibold text-md">$63,000</h1>
    <button className="w-30 italic rounded-lg text-sm font-semibold h-8 bg-white text-green-700 hover:bg-green-700 hover:text-white transition cursor-pointer">View Details</button>
</div>
<div className=" border-gray-400 mt-5 divide-x divide-gray-400 flex lg:space-x-15  space-x-7 items-center rounded-lg justify-center border w-65 lg:w-100 mx-auto">
    <img src={bed} alt="" className="w-20 lg:w-25" />
    <img src={bath} alt="" className=" w-15 lg:w-20 pr-4"/>
    <img src={sqr} alt="" className="w-10 lg:w-15" />
    </div>
</div>
</div>

<div className="mx-auto">
<div >
<img src={house3} alt=""  className="w-70 lg:w-132"/>
</div>
<div className="bg-[#5a5a5a] lg:w-132 w-70 h-30 rounded-b-xl ">
<div className="flex items-center gap-10 lg:gap-60 px-6 justify-center  pt-5 ">
    <h1 className="font-semibold text-md">$63,000</h1>
    <button className="w-30 italic rounded-lg text-sm font-semibold h-8 bg-white text-green-700 hover:bg-green-700 hover:text-white transition cursor-pointer">View Details</button>
</div>
<div className=" border-gray-400 mt-5 divide-x divide-gray-400 flex lg:space-x-15  space-x-7 items-center rounded-lg justify-center border w-65 lg:w-100 mx-auto">
    <img src={bed} alt="" className="w-20 lg:w-25" />
    <img src={bath} alt="" className=" w-15 lg:w-20 pr-4"/>
    <img src={sqr} alt="" className="w-10 lg:w-15" />
    </div>
</div>
</div>

<div className="mx-auto">
<div >
<img src={house1} alt=""  className="w-70 lg:w-132"/>
</div>
<div className="bg-[#5a5a5a] lg:w-132 w-70 h-30 rounded-b-xl ">
<div className="flex items-center gap-10 lg:gap-60 px-6 justify-center  pt-5 ">
    <h1 className="font-semibold text-md">$63,000</h1>
    <button className="w-30 italic rounded-lg text-sm font-semibold h-8 bg-white text-green-700 hover:bg-green-700 hover:text-white transition cursor-pointer">View Details</button>
</div>
<div className=" border-gray-400 mt-5 divide-x divide-gray-400 flex lg:space-x-15  space-x-7 items-center rounded-lg justify-center border w-65 lg:w-100 mx-auto">
    <img src={bed} alt="" className="w-20 lg:w-25" />
    <img src={bath} alt="" className=" w-15 lg:w-20 pr-4"/>
    <img src={sqr} alt="" className="w-10 lg:w-15" />
    </div>
</div>
</div>

<div className="mx-auto">
<div >
<img src={house5} alt=""  className="w-70 lg:w-132"/>
</div>
<div className="bg-[#5a5a5a] lg:w-132 w-70 h-30 rounded-b-xl ">
<div className="flex items-center gap-10 lg:gap-60 px-6 justify-center  pt-5 ">
    <h1 className="font-semibold text-md">$63,000</h1>
    <button className="w-30 italic rounded-lg text-sm font-semibold h-8 bg-white text-green-700 hover:bg-green-700 hover:text-white transition cursor-pointer">View Details</button>
</div>
<div className=" border-gray-400 mt-5 divide-x divide-gray-400 flex lg:space-x-15  space-x-7 items-center rounded-lg justify-center border w-65 lg:w-100 mx-auto">
    <img src={bed} alt="" className="w-20 lg:w-25" />
    <img src={bath} alt="" className=" w-15 lg:w-20 pr-4"/>
    <img src={sqr} alt="" className="w-10 lg:w-15" />
    </div>
</div>
</div>

<div className="mx-auto">
<div >
<img src={house6} alt=""  className="w-70 lg:w-132"/>
</div>
<div className="bg-[#5a5a5a] lg:w-132 w-70 h-30 rounded-b-xl ">
<div className="flex items-center gap-10 lg:gap-60 px-6 justify-center  pt-5 ">
    <h1 className="font-semibold text-md">$63,000</h1>
    <button className="w-30 italic rounded-lg text-sm font-semibold h-8 bg-white text-green-700 hover:bg-green-700 hover:text-white transition cursor-pointer">View Details</button>
</div>
<div className=" border-gray-400 mt-5 divide-x divide-gray-400 flex lg:space-x-15  space-x-7 items-center rounded-lg justify-center border w-65 lg:w-100 mx-auto">
    <img src={bed} alt="" className="w-20 lg:w-25" />
    <img src={bath} alt="" className=" w-15 lg:w-20 pr-4"/>
    <img src={sqr} alt="" className="w-10 lg:w-15" />
    </div>
</div>
</div>

</div>
<div className="justify-center flex mt-10 flex-col">
    <button className="w-30 italic rounded-lg text-sm font-semibold h-8 bg-white text-green-700 hover:bg-green-700 hover:text-white transition cursor-pointer mx-auto">View More</button>
    <h1 className="lg:text-7xl md:text-6xl text-2xl italic mx-auto mt-8 font-semibold w-80 md:w-190 lg:w-270 leading-normal text-center">We are a global, Where Dreams Meets Driveways</h1>
    </div>

    </section>
)

}
export default Section4;