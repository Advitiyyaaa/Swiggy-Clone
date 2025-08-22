import { Link } from "react-router"
export default function RestCard({value}){
    return(
        <Link to={"/city/delhi/"+value?.info?.id}>
            <div className="p-2 transform transition hover:scale-90 duration-400 max-w-154">
                <img className="w-153 h-180 object-cover rounded-2xl" src={"https://media-assets.swiggy.com/swiggy/image/upload/"+value?.info?.cloudinaryImageId}></img>
                <div className="max-w-[95%] mx-auto">
                    <h2 className="m-2 font-bold text-2xl">{value?.info?.name}</h2>
                    <div className="flex ml-2">
                        <div className="bg-green-600 rounded-full p-1 flex items-center justify-center mr-1">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-3 w-3 fill-current text-white"
                                viewBox="0 0 24 24"
                            >
                                <path d="M12 .587l3.668 7.568 8.332 1.151-6.064 5.828 1.48 8.279-7.416-3.967-7.416 3.967 1.48-8.279-6.064-5.828 8.332-1.151z" />
                            </svg>
                        </div>
                        <h3 className="">{value?.info?.avgRating}</h3>
                        <h3 className="ml-2">{value?.info?.sla?.slaString}</h3>
                    </div>
                    <h3 className="ml-2 text-gray-600 text-x">{value?.info?.cuisines.join(', ')}</h3>
                    <h3 className="ml-2">{value?.info?.locality}</h3>
                </div>
            </div>
        </Link>
        
    )
}