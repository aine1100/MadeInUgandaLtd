export default function OurProducts() {
    const products=[
        {
            image:"/agr.webp",
            title:"Agricultural Products",
            desc:"we provide services to our suppliers and clients  a better platform to access and also to sell there produces locally and globally and with all market information"
        },
        {
            image:"/uganda.jpg",
            title:"Handcrafted Products",
            desc:"we provide our clients better platform to connect with there service providers  here locally and globally to international markets around the world"
        }, {
            image:"/fashion.jpg",
            title:"Fashion and apparel",
            desc:"we provide our clients better platform to connect with there service providers  here locally and globally to international markets around the world"
        },
        {
            image:"/pro.jpg",
            title:"Professional Services",
            desc:" we are e-commerce,e-marketing,and exporting company connecting farmers and enterprenuers to real consumers around the world"
        }
    ]
    return (
        <div className="flex items-center justify-center gap-6 md:gap-10 flex-col px-4 md:px-10 py-10 container mx-auto">
            <h1 className="text-xl md:text-2xl font-bold text-gray-600">Our Products</h1>
            <div className="flex flex-wrap md:flex-nowrap gap-6  items-center justify-center">
                {products.map((item, index) => (
                    <div key={index} className="flex flex-col gap-5 w-full md:w-[350px] h-auto shadow-sm shadow-gray-200 rounded-lg p-4 hover:shadow-md transition-all duration-300">
                        <img src={item.image} alt={item.title} className="w-full h-[150px] rounded-lg object-cover" />
                        <div className="flex flex-col gap-3 items-center justify-center flex-1">
                            <p className="text-gray-600 text-center font-semibold text-sm md:text-base">{item.title}</p>
                            <p className="text-gray-500 w-full text-start text-xs md:text-sm px-2">{item.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )

}
