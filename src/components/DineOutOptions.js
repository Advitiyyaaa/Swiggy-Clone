import { dineoutRestaurants } from "../utils/RestaurantData"
import DineOutCard from "./DineOutCard"
export default function RestaurantOptions(){
    return(
        <div className="mt-24 w-[95%] justify-center container mx-auto overflow-x-auto">
            <h1 className="font-bold text-2xl">
                Discover best restaurants on Dineout
            </h1>
            <div className="flex flex-nowrap overflow-x-auto mt-5 gap-4">
                {
                    dineoutRestaurants.map((value)=><DineOutCard key={value?.info?.id} value={value}/>)
                }
            </div>
        </div>
    )
}