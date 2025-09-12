import { useState, useEffect } from "react";

export default function Hero() {
    const button = [
        {
            name: "Shop Now",
            className:
                "bg-primary-color px-5 md:px-10 flex items-center justify-center py-2 rounded-md text-white ",
            link: "/products",
        },
        {
            name: "Join as a seller",
            className:
                "border-[1.5px] border-primary-color px-5  md:px-10 flex items-center justify-center py-2 rounded-md text-primary-color ",
            link: "/register",
        },
    ];

    // Array of image sources
    const images = ["/agr.webp", "/market.webp", "/uganda.jpg"];
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    // Automatically change images after 3 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
        }, 3000); // Change image every 3 seconds
        return () => clearInterval(interval); // Cleanup interval on component unmount
    }, [images.length]);

    return (
        <div className="flex lg:flex-row flex-col items-center justify-center py-8 md:py-16 px-4 md:px-10">
            <div className="flex lg:flex-row flex-col items-center lg:gap-20 xl:gap-44 gap-8 justify-between w-full max-w-7xl">
                {/* Text Section */}
                <div className="flex flex-col gap-5 md:py-10 py-5 flex-1">
                    <h1 className="text-gray-700 font-bold text-xl md:text-2xl lg:text-3xl xl:text-4xl max-w-full lg:max-w-[650px]">
                        Empowering Ugandan Craftsmanship, Connecting the World
                    </h1>
                    <p className="text-gray-600 font-medium text-sm md:text-lg lg:text-xl max-w-full lg:max-w-[650px]">
                        Discover authentic Ugandan products and services, crafted with passion
                        and delivered with purpose. Your gateway to local innovation and global
                        opportunities
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 md:gap-5 py-5">
                        {button.map((item, index) => (
                            <div key={index}>
                                <a href={item.link} className={item.className}>
                                    {item.name}
                                </a>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Image Section */}
                <div className="flex flex-col gap-3 md:gap-5 flex-1 max-w-full lg:max-w-[580px]">
                    {/* Main Image */}
                    <img
                        src={images[currentImageIndex]}
                        alt="Hero"
                        className="w-full h-[200px] sm:h-[250px] md:h-[300px] lg:h-[350px] rounded-md transition-opacity duration-1000 ease-in-out object-cover"
                    />
                    {/* Image Thumbnails */}
                    <div className="flex gap-2 md:gap-5 justify-center">
                        {images.map((item, index) => (
                            <img
                                key={index}
                                src={item}
                                alt={`Thumbnail ${index + 1}`}
                                className={`w-[80px] sm:w-[100px] md:w-[140px] lg:w-[180px] h-[60px] sm:h-[70px] md:h-[80px] lg:h-[100px] rounded-md transition-all duration-500 object-cover ${
                                    index === currentImageIndex
                                        ? "border-[1.86px] p-1 md:p-2 border-green-500"
                                        : "border-[1.5px] p-1 border-gray-300"
                                }`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
