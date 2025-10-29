// Import Swiper
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Autoplay, Pagination } from 'swiper/modules';
import { Quote, Star } from 'lucide-react';

const Testimonial = () => {
    const testimonials = [
        {
            id: 1,
            name: "Emily Johnson",
            rating: 5,
            text: "The flavors at this restaurant are absolutely incredible! Every dish I've tried has been a delightful experience."
        },
        {
            id: 2,
            name: "Michael Chen",
            rating: 4,
            text: "Great food and excellent service. The staff was very attentive and knowledgeable about the menu."
        },
        {
            id: 3,
            name: "Sarah Thompson",
            rating: 5,
            text: "This place is a hidden gem! The attention to detail in both the food presentation and taste is remarkable."
        },
        {
            id: 4,
            name: "David Rodriguez",
            rating: 5,
            text: "I've been to many restaurants, but this one stands out. The ambiance, the service, and most importantly, the food are all top-notch."
        },
        {
            id: 5,
            name: "Lisa Patel",
            rating: 4,
            text: "A wonderful dining experience! The fusion of flavors in their signature dishes is truly unique and delightful."
        }
    ];

    return (
        <div className="py-12 px-4 bg-gray-50">
            <h1 className="text-center text-3xl lg:text-4xl font-bold mb-2">What Our Customers Say</h1>
            <p className="text-center text-gray-600 mb-8">Hear from our happy customers</p>

            <div className="max-w-7xl mx-auto">
                <Swiper
                    modules={[Pagination, Autoplay]}
                    loop={true}
                    speed={600}
                    autoplay={{ delay: 5000, disableOnInteraction: false }}
                    slidesPerView={1}
                    spaceBetween={20}
                    breakpoints={{
                        768: { slidesPerView: 2, spaceBetween: 24 },
                        1024: { slidesPerView: 3, spaceBetween: 30 },
                    }}
                    pagination={{
                        clickable: true,
                        el: null, // we'll hide it on mobile using CSS
                    }}
                    className="testimonial-swiper"
                    style={{
                        "--swiper-pagination-color": "#EF4444",
                        "--swiper-pagination-bullet-inactive-color": "#999999",
                        "--swiper-pagination-bullet-inactive-opacity": "1",
                        "--swiper-pagination-bullet-size": "10px",
                        "--swiper-pagination-bullet-horizontal-gap": "6px",
                    }}
                >
                    {testimonials.map((item) => (
                        <SwiperSlide key={item.id}>
                            <div className="border border-gray-300 hover:border-red-400 shadow-lg shadow-orange-100 hover:shadow-xl hover:shadow-orange-200 rounded-xl flex flex-col p-5 md:p-6 h-full bg-white transition-all duration-300">

                                {/* Star Rating */}
                                <div className="flex gap-1 mb-3 md:mb-4">
                                    {[...Array(5)].map((_, index) => (
                                        <Star
                                            key={index}
                                            className={`w-4 h-4 md:w-5 md:h-5 ${index < item.rating ? "fill-yellow-400 text-yellow-400" : "fill-none text-gray-300"}`}
                                        />
                                    ))}
                                </div>

                                {/* Review Text */}
                                <p className="text-gray-700 text-sm md:text-base leading-relaxed mb-4 md:mb-6 flex-grow">
                                    "{item.text}"
                                </p>

                                {/* Customer Info */}
                                <div className="flex justify-between items-center pt-3 md:pt-4 border-t border-gray-200">
                                    <div>
                                        <h3 className="font-semibold text-red-500 text-sm md:text-lg">{item.name}</h3>
                                        <p className="text-xs md:text-sm text-gray-500 mt-1">CEO, Webelite Builders</p>
                                    </div>
                                    <div className="bg-red-50 p-2 rounded-full">
                                        <Quote className="text-red-400 w-4 h-4 md:w-5 md:h-5" />
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}

                    {/* Pagination dots (hidden on mobile) */}
                    <div className="swiper-pagination !hidden md:!flex justify-center mt-6"></div>
                </Swiper>
            </div>
        </div>
    );
};

export default Testimonial;
