import { useState, useEffect } from "react";

type AnimatedNumberProps = {
    targetNumber: number; // Declare the datatype for targetNumber as number
};

export default function PeopleNumber() {
    const numbers = [
        {
            number: 10000, // Target number
            title: "Farmers",
        },
        {
            number: 8000, // Target number
            title: "Sellers",
        },
        {
            number: 100000, // Target number
            title: "Products",
        },
    ];

    // Function to handle the animation of numbers
    const AnimatedNumber = ({ targetNumber }: AnimatedNumberProps) => {
        const [currentNumber, setCurrentNumber] = useState(0);

        useEffect(() => {
            let start = 0;
            const duration = 2000; // Animation duration in ms
            const increment = Math.ceil(targetNumber / (duration / 50)); // Increment step
            const timer = setInterval(() => {
                start += increment;
                if (start >= targetNumber) {
                    setCurrentNumber(targetNumber); // Ensure it doesn't overshoot
                    clearInterval(timer);
                } else {
                    setCurrentNumber(start);
                }
            }, 50); // Update every 50ms

            return () => clearInterval(timer); // Cleanup interval on unmount
        }, [targetNumber]);

        return <p className="text-3xl md:text-4xl lg:text-5xl font-bold">{currentNumber.toLocaleString()}</p>;
    };

    return (
        <div className="flex flex-col gap-6 md:gap-10 items-center bg-primary-color px-4 md:px-10 py-10">
            <div className="flex flex-col md:flex-row flex-wrap items-center justify-center gap-8 md:gap-12 lg:gap-20">
                {numbers.map((number, index) => (
                    <div key={index} className="flex flex-col md:flex-row items-center">
                        {/* Content */}
                        <div className="flex flex-col items-center gap-2 text-white">
                            <AnimatedNumber targetNumber={number.number} />
                            <p className="text-lg md:text-xl font-semibold">{number.title}</p>
                        </div>

                        {/* Vertical Line (except after the last item) - Hidden on mobile */}
                        {index !== numbers.length - 1 && (
                            <div className="hidden md:block h-16 border-l border-white mx-8 lg:mx-20"></div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
