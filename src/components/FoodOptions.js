import { imageGridCards } from "../utils/FoodData";
import FoodCard from "./FoodCard";
export default function FoodOptions(){
    return(
        <div className="w-[95%] container mx-auto flex flex-nowrap overflow-x-auto mt-24 gap-2 scrollbar-hide">
            
            {
                imageGridCards.map((value)=><FoodCard key={value.id} value={value}/>)
            }
        </div>
    )
}