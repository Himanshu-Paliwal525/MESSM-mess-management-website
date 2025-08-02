import { useState } from "react";

const Banner = ({ header, para, style, bannerContent }) => {
    const [isHovered, setIsHovered] = useState(false);
    return (
        <div
            className="flex my-5 mx-[30px] rounded-2xl lg:h-[400px] cursor-pointer transition-all duration-300  ease-in-out hover:scale-[1.02] relative"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            style={style}
        >
            <div
                className="flex justify-around sm:justify-between rounded-2xl flex-col gap-20 p-8 w-full"
                style={bannerContent}
            >
                <div className="font-bold text-3xl md:text-6xl lg:text-7xl z-10">
                    {header}
                </div>
                <div className="font-[500] md:text-2xl lg:text-3xl z-10">
                    {para}
                </div>
            </div>
            <div
                className={`absolute h-full w-full rounded-2xl ${
                    isHovered ? "bg-[rgba(0,0,0,0.2)]" : ""
                }`}
            ></div>
        </div>
    );
};

export default Banner;
