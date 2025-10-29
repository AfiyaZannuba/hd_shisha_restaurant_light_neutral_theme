import Chef from "../assets/Chefcook.json"
import Lottie from "lottie-react"
import Playstore from "../assets/playstore.png"
import Appstore from "../assets/appstore.png"

const KeyFeatures = () => {
    return (
        <div className="bg-orange-50 py-12 sm:py-16 lg:py-20">
            <div className="flex flex-col lg:flex-row max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 gap-8 lg:gap-0">
                {/* Left Section - Lottie Animation */}
                <div className="w-full lg:w-1/2 flex items-center justify-center order-2 lg:order-1">
                    <Lottie
                        animationData={Chef}
                        className='w-[280px] sm:w-[350px] md:w-[400px] lg:w-[500px]'
                    />
                </div>

                {/* Right Section - Content */}
                <div className="w-full lg:w-1/2 flex flex-col space-y-4 sm:space-y-5 lg:space-y-7 justify-center order-1 lg:order-2 text-center lg:text-left">
                    <h2 className="text-red-600 font-semibold text-base sm:text-lg lg:text-xl tracking-wide">
                        KEY FEATURES
                    </h2>
                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                        Enjoy a seamless <span className="text-red-500">Ordering</span> Experience
                    </h1>
                    <p className="text-sm sm:text-base lg:text-lg text-gray-700 leading-relaxed max-w-xl mx-auto lg:mx-0">
                        From fast delivery to a wide selection of cuisines, our food ordering service has everything you need to satisfy your cravings.
                    </p>
                    <div className='flex gap-2 sm:gap-3 pt-2 sm:pt-4 justify-center lg:justify-start'>
                        <img
                            src={Playstore}
                            alt="Get it on Google Play"
                            className='h-10 sm:h-12 lg:h-14 w-auto'
                        />
                        <img
                            src={Appstore}
                            alt="Download on the App Store"
                            className='h-10 sm:h-12 lg:h-14 w-auto'
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default KeyFeatures