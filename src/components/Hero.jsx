import ShishaHero from "../assets/hd-shisha-hero.png"
import Playstore from "../assets/playstore.png"
import appstore from "../assets/appstore.png"
import time from "../assets/time.png"
import Star from "../assets/star.png"
import StarOutline from "../assets/star-outline.png"
// import Tomatocut from "../assets/tomatocut.png" // can keep as decorative
// import Cabbage from "../assets/Cabbage.png" // decorative element
import Tobacco from "../assets/hd_tobacco-hero-page.png"
import CutLemons from "../assets/hd-cut-lemons-hero-page.png"

const Hero = () => {
    return (
        <div className="bg-orange-50 min-h-[500px] sm:min-h-[600px] lg:h-[600px] overflow-hidden">
            <div className="flex lg:flex-row flex-col items-center justify-center p-5 sm:p-8 lg:max-w-7xl mx-auto relative">

                {/* Left Section */}
                <div className="w-full lg:w-1/2 space-y-4 sm:space-y-6 lg:px-10 relative z-20 mb-8 lg:mb-0">
                    <div className="flex gap-2 justify-center lg:justify-start">
                        <img src={Playstore} alt="playstore" className="w-24 h-9 sm:w-28 sm:h-10" />
                        <img src={appstore} alt="appstore" className="w-24 h-9 sm:w-28 sm:h-10" />
                    </div>
                    <h1 className="font-bold text-2xl sm:text-3xl lg:text-4xl tracking-normal text-center lg:text-left">
                        <span className="text-red-500">Premium</span> Shisha & Lounge Experience
                    </h1>
                    <p className="text-sm sm:text-base text-gray-600 text-center lg:text-left">
                        Relax and unwind at our shisha lounge with a wide variety of premium flavors, cozy ambiance, and excellent service for an unforgettable evening.
                    </p>
                    <div className="flex gap-3 justify-center lg:justify-start flex-wrap">
                        <button className="bg-red-500 px-4 sm:px-5 py-2 sm:py-2.5 rounded-lg text-white hover:bg-red-600 hover:scale-110 transition-all text-sm sm:text-base">
                            Book a Table
                        </button>
                        <button className="bg-white px-4 sm:px-5 py-2 sm:py-2.5 rounded-lg border border-red-500 text-red-500 hover:bg-white hover:scale-110 transition-all text-sm sm:text-base">
                            Contact Us
                        </button>
                    </div>
                </div>

                {/* Right Section */}
                <div className="w-full lg:w-1/2 relative h-[300px] sm:h-[350px] lg:h-[500px]">
                    <img
                        src={ShishaHero} // ideally replace with a shisha pipe image
                        alt="shisha"
                        className="mx-auto spin w-[250px] sm:w-[300px] lg:w-auto max-w-full"
                    />

                    {/* Fast Service Badge */}
                    <div className="bg-red-50 gap-1 text-lg flex border-red-200 border items-center absolute bottom-8 right-4 sm:bottom-12 sm:right-8 lg:bottom-16 lg:right-14 px-2 py-1 sm:px-4 sm:py-2 rounded-full shadow-sm">
                        <img src={time} alt="time" className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12" />
                        <p className="leading-4 text-xs sm:text-sm font-semibold">
                            Cozy & <br /> Quick Service
                        </p>
                    </div>

                    {/* Rating Badge */}
                    <div className="bg-red-50 leading-none flex flex-col gap-1 text-lg px-2 py-1 sm:px-4 sm:py-2 border-red-200 border absolute top-4 right-8 sm:top-8 sm:right-20 lg:top-10 lg:right-36 rounded-full items-center shadow-sm">
                        <p className="leading-4 text-xs sm:text-sm font-semibold">Top Rated</p>
                        <div className="flex gap-0.5">
                            <img src={Star} className="w-3 h-3 sm:w-4 sm:h-4" alt="star" />
                            <img src={Star} className="w-3 h-3 sm:w-4 sm:h-4" alt="star" />
                            <img src={Star} className="w-3 h-3 sm:w-4 sm:h-4" alt="star" />
                            <img src={Star} className="w-3 h-3 sm:w-4 sm:h-4" alt="star" />
                            <img src={StarOutline} className="w-3 h-3 sm:w-4 sm:h-4" alt="star" />
                        </div>
                    </div>

                    {/* Flavors Badge */}
                    <div className="flex flex-col bg-red-50 border-red-200 border px-3 py-1 sm:px-4 sm:py-2 lg:px-6 lg:py-2 absolute top-8 left-4 sm:top-12 sm:left-12 lg:top-16 lg:left-24 rounded-full items-center shadow-sm">
                        <h1 className="text-red-500 text-xl sm:text-2xl font-bold">50+</h1>
                        <p className="text-xs sm:text-sm font-semibold">Shisha Flavors</p>
                    </div>

                    {/* Decorative Tomato image */}
                    <img
                        src={Tobacco}
                        alt="decorative"
                        className="absolute hidden md:block bottom-12 left-0 w-20 lg:bottom-20 lg:left-4 lg:w-32"
                    />
                </div>

                {/* Cabbage image - decorative */}
                <img
                    src={CutLemons}
                    alt="decorative"
                    className="absolute bottom-0 left-2 w-28 sm:w-36 lg:w-44 sm:left-5 lg:top-[410px] z-0 opacity-80 lg:opacity-100"
                />
            </div>
        </div>
    )
}

export default Hero
