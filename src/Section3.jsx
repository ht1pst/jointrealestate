import recent1 from "../src/assets/Recent1.png";
import recent2 from "../src/assets/recent2.png";
import recent3 from "../src/assets/recent3.png";
function Section3(){
return(
    <section className="left-0 w-full absolute mt-450 lg:mt-420 bg-black h-400 lg:h-200">
        <div className="text-white lg:px-10 px-7  mt-20">
            <p className="text-xl italic">Best Projects Of The Years</p>
            <div className="flex lg:flex-row flex-col justify-between">
            <h1 className="lg:text-6xl text-4xl font-semibold">Our Recent Project</h1>
            <div className="flex gap-4 mt-6"> 
               <button className="bg-white text-green-800 w-12 h-12 rounded-full font-semibold"> Prev </button> 
                <button className="bg-green-800 text-white w-12 h-12 rounded-full font-semibold"> Next</button> 
            </div>
            </div>

            <div className="flex lg:flex-row flex-col md:px-40 justify-center gap-10 mt-20">
<div className="text-black bg-[#5a5a5a] lg:w-100 lg:h-95 h-98 md:h-95 rounded-xl w-65 md:w-100 mx-auto">
    <img src={recent1} alt="" className=" lg:w-100 md:w-100 w-65 h-40 md:h-50" />
    <h1 className="font-semibold  text-2xl px-3 lg:px-4 md:px-4 mt-3">"Home That Match Your Life"</h1>
    <p className="lg:w-100 leading-normal text-lg px-2 lg:px-8 md:px-8 mt-2 ">Whether you're buying your first home, upgrading for more space, or downsizing for simplicity, we're here for you.</p>
</div>

<div className="text-black bg-[#5a5a5a] lg:w-100 lg:h-95 h-98 md:h-95 rounded-xl w-65 md:w-100 mx-auto">
    <img src={recent2} alt="" className=" lg:w-100 md:w-100 w-65  h-40 md:h-50" />
    <h1 className="font-semibold  text-2xl px-3 lg:px-4 md:px-4 mt-3">"Discover The Next Chapter"</h1>
    <p className="lg:w-100 leading-normal text-lg px-2 lg:px-8 md:px-8 mt-2 ">Whether you're buying your first home, upgrading for more space, or downsizing for simplicity, we're here for you.</p>
</div>

<div className="text-black bg-[#5a5a5a] lg:w-100 lg:h-95 h-90 md:h-95 rounded-xl md:w-100 w-65 mx-auto">
    <img src={recent3} alt="" className=" lg:w-100 md:w-100 w-65  h-40 md:h-50" />
    <h1 className="font-semibold  text-2xl px-3 lg:px-4 md:px-4 mt-3">"Smart.Simple.Sold"</h1>
    <p className="lg:w-100 leading-normal text-lg px-2 lg:px-8 md:px-8 mt-2 ">Whether you're buying your first home, upgrading for more space, or downsizing for simplicity, we're here for you.</p>
</div>
            </div>
        </div>
    </section>
)

}

export default Section3;