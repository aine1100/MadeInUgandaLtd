import FAQSection from "./faq"

export default function AboutUs() {
    const aim=[
        {
            title:"Vision",
            desc:"To become the leading platform that connects Ugandan businesses and artisans to a global marketplace, empowering local talent and fostering sustainable growth while showcasing the rich heritage and quality of Ugandan products."
        },
        {
            title:"Mission",
            desc:"Our mission is to create an inclusive and innovative platform that supports Ugandan entrepreneurs by providing them with tools to market, sell, and grow their businesses. We aim to inspire trust, drive economic development, and promote the excellence of Ugandan products and services worldwide."
        }
    ]
    return (
        <div className="flex flex-col py-10 px-4 md:px-10">
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-20 xl:gap-44 items-center py-10 lg:py-20">
               <div className="flex flex-col gap-5 flex-1">
                   <h1 className="text-xl md:text-2xl font-semibold text-gray-600">What we are?</h1>
                   <p className="max-w-full lg:max-w-[700px] text-gray-500 text-sm md:text-base">
                       Welcome to Made in Uganda Online Ltd, your trusted partner in promoting and celebrating locally crafted products and services. Our mission is to empower Ugandan entrepreneurs, artisans, and businesses by providing a platform to showcase their unique talents, innovative solutions, and high-quality goods to a global audience. We take pride in fostering economic growth, supporting sustainability, and bridging the gap between local creators and customers. At Made in Uganda Online Ltd, we believe in the potential of our people, the richness of our culture, and the power of collaboration to build a brighter future for Uganda.
                   </p>
               </div>
               <div className="flex-1 flex justify-center">
                   <img
                       src="/pro.jpg"
                       alt="About us"
                       className="w-full max-w-[400px] md:max-w-[500px] lg:max-w-[580px] h-[250px] md:h-[300px] lg:h-[350px] rounded-md object-cover"
                   />
               </div>
            </div>
            
            <div className="flex flex-col items-center justify-center gap-6 md:gap-10 py-10">
                <h1 className="text-gray-600 font-semibold text-xl md:text-2xl text-center">What we aim at our company</h1>
                <div className="flex flex-col md:flex-row gap-8 md:gap-12 lg:gap-20 items-center justify-center">
                    {aim.map((item,index)=>(
                        <div className="bg-primary-color text-white flex-col rounded-lg px-5 py-6 flex items-center w-full max-w-[350px] gap-5 hover:shadow-lg transition-shadow duration-300" key={index}>
                            <h1 className="text-lg md:text-xl lg:text-2xl font-semibold text-center">{item.title}</h1>
                            <p className="font-medium text-sm md:text-base text-center px-2">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
            
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-20 xl:gap-44 py-10 items-start">
                <div className="flex flex-col gap-6 md:gap-10 items-center lg:items-start flex-1">
                    <h1 className="text-gray-600 font-semibold text-xl md:text-2xl">Why Choosing Us</h1>
                    <img
                        src="/fashion.jpg"
                        alt="Why choose us"
                        className="w-full max-w-[400px] md:max-w-[500px] lg:max-w-[550px] h-[300px] md:h-[400px] lg:h-[500px] rounded-md object-cover"
                    />
                </div>
                <div className="flex-1">
                    <FAQSection/>
                </div>
            </div>
        </div>
    )
}