import { FaUser } from "react-icons/fa";

export default function Header(){
    return(
        <div className="w-full flex justify-between sticky top-0 z-50 bg-white shadow-sm px-4 md:px-6 lg:px-10 py-4 h-[60px]">
            <p className="text-gray-600 font-semibold text-sm md:text-base">Welcome to your account</p>
            <div className="flex gap-2 md:gap-5 items-center justify-center">
                <a href=""><FaUser className="text-gray-600 text-lg md:text-xl"/></a>
                <p className="text-gray-500 text-sm md:text-base hidden sm:block">Profile</p>
            </div>
        </div>
    )
}