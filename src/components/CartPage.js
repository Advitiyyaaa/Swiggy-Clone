import { useSelector } from "react-redux"
import CartCard from "./CartCard"
export default function CartPage(){
    const items = useSelector((state)=>state.cartslicer.items)
    return(
        <div className="mt-6 w-[60%] container mx-auto flex-col items-center justify-center">
            <p className="text-4xl font-bold ml-2 text-gray-600">Cart</p>
            {
                items.map((value)=><CartCard key={value.id} value={value}></CartCard>)
            }
        </div>
    )
}