export default function WhoWeAre() {
    const videos = [
        {
            video: "https://www.youtube.com/embed/jh6QS2jmuJI",
            name: "Who are Made in uganda?",
            desc:"what we do at made in uganda online ltd which helped farmers to become millionaires"
        },
        {
            video: "https://www.youtube.com/embed/jh6QS2jmuJI",
            name: "What does made in uganda do?",
            desc:"what we do at made in uganda online ltd which helped farmers to become millionaires"

        },
        {
            video: "https://www.youtube.com/embed/jh6QS2jmuJI",
            name: "What do they impact to community?",
            desc:"what we do at made in uganda online ltd which helped farmers to become millionaires"

        },
    ];

    return (
        <div className="flex flex-col mx-auto px-4 md:px-10 py-10">
            <div className="flex flex-col items-center justify-center gap-5">
                <h1 className="text-xl md:text-2xl font-bold text-gray-600">What We Do</h1>
                <p className="text-gray-500 max-w-[350px] md:max-w-[600px] lg:max-w-[750px] text-center text-sm md:text-base">
                    At Made in Uganda Online Ltd, we are dedicated to showcasing the beauty of Ugandan craftsmanship while empowering local artisans and businesses. Our platform connects Ugandan-made products to the world, driving economic growth and sustainability.
                </p>
                <div className="flex flex-wrap justify-center gap-6 md:gap-10 mt-8">
                    {videos.map((item, index) => (
                        <div key={index} className="flex flex-col gap-5 w-full max-w-[300px] h-auto hover:shadow-md transition-all duration-300 shadow-sm shadow-gray-200 rounded-lg p-4">
                            <iframe
                                src={item.video}
                                title={item.name}
                                className="w-full h-[160px] md:h-[180px] rounded-lg"
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            ></iframe>
                            <div className="flex flex-col gap-2 items-center justify-center">
                                <p className="text-gray-600 text-center font-semibold text-sm md:text-base">{item.name}</p>
                                <p className="text-gray-500 text-center text-xs md:text-sm px-2">{item.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
