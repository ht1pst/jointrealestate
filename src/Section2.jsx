import heroimg2 from '../src/assets/hero2.png';
function Section2(){
return(
   <section className='bg-gradient-to-t from-black to-gray-800 absolute left-0 w-full mt-235 md:mt-235 h-220 md:h-250'>
    <div className='flex justify-center items-center gap-20 md:gap-10 lg:flex-row flex-col px-5 md:px-10 pt-30'>
        <div className='text-white'>
            <p className='text-xl font-semibold md:mt-5'>Three Steps. Three minutes</p>
            <h1 className='md:text-5xl text-4xl leading-normal font-bold md:w-140 mt-7'>Every Thing Should Be This Easy....</h1>
            <p className="mt-4 text-gray-300 text-xl lg:text-2xl lg:w-150">
      Find your dream property in just a few clicks. Browse listings, connect
      with agents, and make smarter decisions all in one platform.
    </p>
    <button className="mt-6 px-6 py-3 bg-green-600 text-white font-semibold rounded-lg shadow-lg hover:bg-green-700 transition">
      Get Started
    </button>
        </div>
        <div>
            <img src={heroimg2} alt="" className='lg:w-150 md:w-110'  />
        </div>
    </div>
   </section>
)

}
export default Section2;