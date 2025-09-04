import heroimg from '../src/assets/hero.png';
import build from '../src/assets/Build.png';

function Hero() {
  return (
    <section id='home'
      className="absolute mt-16 md:mt-18 left-0 w-full h-220 bg-cover bg-center object-cover" 
      style={{ backgroundImage: `url(${heroimg})` }}
    >
      {/* Dark Overlay behind content */}
      <div className="absolute inset-0 bg-black/60 z-10"></div>

      {/* All Content */}
      <div className="relative z-10">
        {/* Hero Text + Input */}
        <div className="pt-50 space-y-6 md:px-10  lg:px-40 px-4 ">
          <p className="text-gray-400 font-semibold text-2xl md:text-2xl">Welcome To BUILDart.co</p>
          <h1 className="text-white text-4xl md:text-7xl font-bold leading-tight md:w-130 ">Creative Real Estate Firm</h1>
          <p className="text-white md:text-xl text-lg md:w-160 ">
            Home for All is an estate company that offers services like property appraisal 
            as well as the sale, purchase, and investment of real estate and properties.
          </p>

          {/* Input + Button */}
          <div className='flex gap-5 md:gap-2 flex-col md:flex-row' >
            <input
              type="text"
              placeholder="Enter your email"
              className='bg-white h-13 w-60 md:w-80 md:px-10 px-4 font-semibold rounded-lg'
            />
            <button  className='bg-green-700 text-white w-30  h-13 md:w-30 rounded-lg font-semibold'>
              Get a Quote
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
