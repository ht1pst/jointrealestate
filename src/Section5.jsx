import smiling from "../src/assets/smiling.png";
function Section5(){
    return(
      <section id="agents" className="absolute left-0 w-full lg:mt-1145 mt-1500 md:mt-1200 text-white bg-black lg:h-250 md:h-300 h-270">
        <div className="flex lg:flex-row flex-col gap-10 lg:px-20 lg:mt-40 px-4 md:px-20 mt-30 pt-20"> 
            <div>
                <h1 className="lg:text-6xl text-3xl  italic font-semibold flex ">The Transfer of Real Estate</h1>
                <p className="leading-normal text-xl lg:w-170 font-semibold mt-10 md:px-">With deep local knowledge, unmatched market insight, and a client-first approach, we offer a personalized real estate experience tailored to your goals. From luxury homes to budget-friendly listing, we connect you to the best properties in your Region</p>
                <div className="gap-3 flex mt-10 md: ">
                    <button className="bg-green-700 text-white w-40 h-15 rounded-full italic text-lg font-semibold">Book Now</button>
                    <button className="bg-white text-green-700 w-40 h-15 rounded-full italic text-lg font-semibold">Read More</button>
                </div>
                <div className="flex gap-10 lg:gap-20 mt-10 ">
                    <div>
                        <h1 className="italic text-2xl lg:text-6xl md:text-5xl font-semibold">12+</h1>
                        <p className="font-semibold italic ">Customers</p>
                    </div>

                    <div>
                        <h1 className="italic text-2xl lg:text-6xl font-semibold  md:text-5xl">14+</h1>
                        <p className="font-semibold italic">Offices</p>
                    </div>

                    <div>
                        <h1 className="italic text-2xl lg:text-6xl font-semibold  md:text-5xl">10+</h1>
                        <p className="font-semibold italic">Students</p>
                    </div>
                </div>
            </div>
            <div>
                <img src={smiling} alt="" className="flex  md:w-120"  />
            </div>
        </div>
      </section>
    )
}
export default Section5;