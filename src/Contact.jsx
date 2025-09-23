import about from '../src/assets/aboutbg.png';
function Contact(){
    return(
        <section id='contact' className="left-0 absolute w-full lg:mt-1370 md:mt-1490 md:px-20 lg:h-220 h-350 mt-1770 px-5 lg:px-1 object-cover"  style={{ backgroundImage: `url(${about})`,backgroundRepeat: "no-repeat",
    backgroundSize: "cover",
    backgroundPosition: "center", }}>
             <div className="absolute inset-0 bg-black/20 z-10"></div>

            <div className="relative z-10 flex lg:flex-row flex-col mt-20 gap-30 justify-center lg:pt-45">
                <div >
                    <h1 className='text-white italic text-4xl md:text-5xl font-semibold'>About Us</h1>
                    <p className=' italic  lg:w-120 mt-10 md:w-140 md:text-lg leading-relaxed text-green-100'>Our mission is simple; From residential homes and luxury estates to commercial properties and investment opportunities, we offer a full range of real estate services tailored to meet your unique goals, we're proud of our reputation for excellence, and even more proud of the trust our clients place in us</p>
                    <p className=' italic text-green-100 mt-10'>Let's move forward together.</p>
                      <p className=' italic text-gray-300 mt-10'>Read More</p>
                    
                </div>

                <div className=''>
                  <form action="">
                    <h1 className='text-white lg:text-6xl text-5xl font-semibold '>Contact us</h1>
                    <div className=''>
                        <div  className='flex lg:flex-row flex-col gap-7 mt-15'>
                        <input type="text" placeholder="First name" className='bg-white text-black w-70 md:w-150 lg:w-70 px-5 h-13' />
                         <input type="text" placeholder="Last name" className='bg-white text-black w-70 px-5 h-13 md:w-150 lg:w-70' />
                         </div>
                         <div className='flex lg:flex-row flex-col gap-7 mt-10' >
                          <input type="text" placeholder="Email Address" className='bg-white text-black w-70 px-5 h-13 md:w-150 lg:w-70' />
                           <input type="number" placeholder="Phone Number" className='bg-white text-black w-70 px-5 h-13 md:w-150 lg:w-70' />
                           </div>

                          <textarea name="" id="" className='bg-white text-gray-400 lg:w-147 px-6 h-25 font-semibold mt-10 pt-7 w-70 md:w-150 lg:w-70'  >Message</textarea>
                    </div>
                      <button className="bg-green-700 text-white w-40 h-15  italic text-lg font-semibold mt-4">Submit</button>
                  </form>
                </div>
            </div>
        </section>
    )
}
export default Contact;