import build from "../src/assets/Build.png";
import mail from "../src/assets/Icon.png";
import phone from "../src/assets/phone.png";
import insta from "../src/assets/insta.png";
import you from "../src/assets/you.png";
import twit from "../src/assets/twit.png";
import about from '../src/assets/aboutbg.png';

import english from '../src/assets/english.png';
function Section6(){
return(
    <section className="w-full absolute left-0 lg:mt-1790 mt-2200 md:mt-1920 object-cover lg:h-70 h-160"  style={{ backgroundImage: `url(${about})` }}>
       <div className="flex flex-col lg:flex-row lg:gap-70 gap-10 px-3 mt-15 justify-center md:px-20"> 
        <div>
<img src={build} alt="" />
<p className="text-gray-300 text-lg lg:w-80 md:w-80 italic leading-normal mt-5 ">BUILDart.co is a gated community with a great location. Located downtown, you're within walking distance of parks, and the...</p>
        </div>

        <div>
            <h1 className="text-4xl text-white font-semibold">Contact Us</h1>
            <p className="text-gray-300 text-lg mt-5 ">Dream house villas San Diego, CA, USA</p>
            <div className="flex items-center gap-3 text-gray-300  text-lg">
                <img src={phone} alt="" />
                <p>+1 1232 3443 456</p>
            </div>
            <div className="flex items-center gap-3 text-gray-300  text-lg">
                <img src={mail} alt="" />
                <p>luxuryhome2025@gmail.com</p>
            </div>
        </div>

        <div>
            <h1 className="text-4xl text-white lg:w-50 font-semibold">Follow Us</h1>
            <div className="flex gap-7 mt-5">
                <img src={insta} alt="" />
                 <img src={you} alt="" />
                  <img src={twit} alt="" />
            </div>
              <img src={english} alt="" className="h-10 mt-5"/>
        </div>
        </div> 
    </section>
)

}
export default Section6;