import { addItems,incrementItems,decrementItems } from "../Stored/Cartslicer"
import {useDispatch,useSelector} from "react-redux"
export default function ItemCard({items}){
    const dispatch = useDispatch()
    
    const counter = useSelector((state)=>state?.cartslicer?.items)

    const element = counter?.find(item=>item?.id===items?.id)

    const count = element?element.quantity:0;

    function addEventHandle(){
        dispatch(addItems(items))
    }
    function incrementEventHandle(){
        dispatch(incrementItems(items))
    }
    function decrementEventHandle(){
        dispatch(decrementItems(items))
    }
    function veg(){
        return(
            <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="20" height="20" rx="2" fill="#008000" />
                <circle cx="12" cy="12" r="6" fill="#FFFFFF" />
            </svg>
        )
    }
    function non_veg(){
        return(
            <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="20" height="20" rx="2" fill="#8B0000" />
                <circle cx="12" cy="12" r="6" fill="#FFFFFF" />
            </svg>
        )
    }
    return(
        <>
        <div className="my-4 w-full flex justify-between">
            <div className="max-w-[60%] h-42">
                {
                    items?.isVeg === 1 ? veg() : non_veg()
                }
                <p className="text-xl font-bold text-gray-600">{items?.name}</p>
                <p className="font-[500]">{"₹"+(items?.price?items?.price/100:items?.defaultPrice/100)}</p>
                <div className="flex items-center gap-0.5">
                    <svg 
                        className="w-4 h-4 text-green-600 fill-current" 
                        viewBox="0 0 24 24" 
                        xmlns="http://www.w3.org/2000/svg"
                        >
                        <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                    </svg>
                    <span className="text-green-600 text-sm font-bold mr-1">{items?.ratings?.aggregatedRating?.rating}</span>
                    <span className="text-gray-500 text-sm">{`(${items?.ratings?.aggregatedRating?.ratingCountV2})`}</span>
                </div>
                <p className="overflow-hidden text-ellipsis whitespace-nowrap text-gray-500 text-l font-[500]">{items?.description}</p>
            </div>
            <div className="w-[20%] relative">
                <img className="w-39 h-36 object-cover rounded-2xl" src={"https://media-assets.swiggy.com/swiggy/image/upload/"+items?.imageId}></img>
                {
                    count===0?(
                    <button className="absolute bottom-3 left-3 text-green-600 py-2 px-12 bg-white rounded-xl font-bold shadow-md" onClick={()=>addEventHandle()}>ADD</button>
                    ):(
                    <div className={`absolute bottom-3 left-3 text-green-600 py-2 px-1 bg-white rounded-xl font-bold shadow-md flex`}>
                        <button className="px-4" onClick={()=>decrementEventHandle()}>-</button>
                        <span className={`${count>=10?"px-3":"px-4"}`}>{count}</span>
                        <button className="px-4" onClick={()=>incrementEventHandle()}>+</button>
                    </div>
                    )
                }
                
            </div> 
        </div>
        <hr></hr>
        </>
    )
}