// import Swiggy from "../assets/swiggy.png"
// import Zomato from "../assets/zomato.png"
// import Magicpin from "../assets/magicpin.png"
// import Chowman from "../assets/chowman-logo.png"
import Noon from "../assets/hd-noon.png"
import Talabat from "../assets/hd-talabat.png"
import Careem from "../assets/hd-careem.png"
import Deliveroo from "../assets/hd-deliveroo.png"

const Partners = () => {
    return (
        <div className="py-8 sm:py-10 lg:py-12 bg-white">
            <div className="text-center px-4 sm:px-6 lg:px-8">
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4 text-red-500">
                    Our Partners
                </h1>
                <p className="text-sm sm:text-base lg:text-xl max-w-4xl mx-auto leading-relaxed text-gray-700">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                </p>
                <div
                    style={{
                        maskImage: 'linear-gradient(to right, hsl(0 0% 0% / 0), hsl(0 0% 0% / 1) 10%, hsl(0 0% 0% / 1) 90%, hsl(0 0% 0% / 0))',
                        WebkitMaskImage: 'linear-gradient(to right, hsl(0 0% 0% / 0), hsl(0 0% 0% / 1) 10%, hsl(0 0% 0% / 1) 90%, hsl(0 0% 0% / 0))',
                    }}
                    className="max-w-6xl mx-auto mt-6 sm:mt-8 lg:mt-10 py-2 flex gap-3 sm:gap-4 flex-nowrap overflow-hidden"
                >
                    <div className="flex gap-3 sm:gap-4 loop-scroll">
                        <div className="shadow-orange-200 shadow-md p-3 sm:p-4 w-48 sm:w-64 lg:w-80 bg-white rounded-lg flex items-center justify-center">
                            <img src={Noon} alt="Noon" className="w-full h-auto object-contain" />
                        </div>
                        <div className="shadow-orange-200 shadow-md p-3 sm:p-4 w-48 sm:w-64 lg:w-80 bg-white rounded-lg flex items-center justify-center">
                            <img src={Talabat} alt="Talabat" className="w-full h-auto object-contain" />
                        </div>
                        <div className="shadow-orange-200 shadow-md p-3 sm:p-4 w-48 sm:w-64 lg:w-80 bg-white rounded-lg flex items-center justify-center">
                            <img src={Careem} alt="Careem" className="w-full h-auto object-contain" />
                        </div>
                        <div className="shadow-orange-200 shadow-md p-3 sm:p-4 w-48 sm:w-64 lg:w-80 bg-white rounded-lg flex items-center justify-center">
                            <img src={Deliveroo} alt="Deliveroo" className="w-full h-auto object-contain" />
                        </div>
                    </div>

                    <div className="flex gap-3 sm:gap-4 loop-scroll">
                        <div className="shadow-orange-200 shadow-md p-3 sm:p-4 w-48 sm:w-64 lg:w-80 bg-white rounded-lg flex items-center justify-center">
                            <img src={Noon} alt="Noon" className="w-full h-auto object-contain" />
                        </div>
                        <div className="shadow-orange-200 shadow-md p-3 sm:p-4 w-48 sm:w-64 lg:w-80 bg-white rounded-lg flex items-center justify-center">
                            <img src={Talabat} alt="Talabat" className="w-full h-auto object-contain" />
                        </div>
                        <div className="shadow-orange-200 shadow-md p-3 sm:p-4 w-48 sm:w-64 lg:w-80 bg-white rounded-lg flex items-center justify-center">
                            <img src={Careem} alt="Careem" className="w-full h-auto object-contain" />
                        </div>
                        <div className="shadow-orange-200 shadow-md p-3 sm:p-4 w-48 sm:w-64 lg:w-80 bg-white rounded-lg flex items-center justify-center">
                            <img src={Deliveroo} alt="Deliveroo" className="w-full h-auto object-contain" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Partners