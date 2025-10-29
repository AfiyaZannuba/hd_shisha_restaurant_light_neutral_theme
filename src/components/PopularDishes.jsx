import pizza1 from '../assets/pizza1.png'
import pizza2 from '../assets/pizza2.png'
import pizza3 from '../assets/pizza3.png'
import Card from './Card'

const PopularDishes = () => {
    const menu = [
        {
            id: 1,
            pizza: pizza1,
            name: "Peporoni Pizza",
            desc: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nemo laudantium hic voluptas.",
            rating: 4
        },
        {
            id: 2,
            pizza: pizza2,
            name: "Sushi Pizza",
            desc: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nemo laudantium hic voluptas.",
            rating: 4
        },
        {
            id: 3,
            pizza: pizza3,
            name: "Margarita Pizza",
            desc: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nemo laudantium hic voluptas.",
            rating: 4
        },
    ]

    return (
        <div className="py-12 sm:py-16 lg:py-20 bg-gray-800">
            <div className="text-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className='text-2xl sm:text-3xl lg:text-4xl font-bold text-red-500'>
                    Popular Dishes
                </h1>
                <p className='text-sm sm:text-base lg:text-xl pt-2 text-white max-w-2xl mx-auto'>
                    Check out our most popular and highly-rated dishes.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 pt-8 sm:pt-10 lg:pt-11 gap-5 sm:gap-6 lg:gap-7">
                    {
                        menu.map((item) => {
                            return <Card key={item.id} menu={item} />
                        })
                    }
                </div>
            </div>
        </div>
    )
}

export default PopularDishes