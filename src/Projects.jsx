import pro1 from "../src/assets/Project1.png";
import pro2 from "../src/assets/project2.png";
import pro3 from "../src/assets/project3.png";
function Projects(){

return(
   <section className="w-full left-0 absolute mt-2120 lg:mt-1590 bg-black lg:h-200 h-90 md:h-100 md:mt-1820" >
<div className="pt-10 lg:pt-40">
    <div className="flex flex-col justify-center">
    <h1 className="text-white text-4xl lg:text-6xl italic font-bold mx-auto">Other Projects</h1>
    <p className="text-gray-400 italic text-md lg:text-2xl mx-auto mt-3">Other projects by us in different locations</p>
    </div>
    <div className="flex items-center">
<div>
    <img src={pro1} alt=""/>
</div>

<div>
    <img src={pro2} alt="" />
</div>

<div>
    <img src={pro3} alt="" />
</div>
    </div>
</div>

 <div className="flex justify-center mt-6 space-x-2">
        <span className="w-3 h-3 bg-green-500 rounded-full"></span>
        <span className="w-3 h-3 bg-gray-400 rounded-full"></span>
        <span className="w-3 h-3 bg-gray-400 rounded-full"></span>
        <span className="w-3 h-3 bg-gray-400 rounded-full"></span>
      </div>
   </section>
)


}
export default Projects;