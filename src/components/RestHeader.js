import {useSelector} from "react-redux"
import { Link } from "react-router"
export default function RestHeader(){
    const counter = useSelector((state)=>state.cartslicer.cart)
    return(
        <div className="p-5 shadow-md bg-gray-800">
            <div className="mx-25 flex items-center justify-between">
                <div className="text-[#ff5200] text-5xl font-bold hover:scale-105 transform transition duration-200 rounded-2xl">Swiggy</div>
                <div className="flex justify-between font-bold text-2xl gap-10 text-white">
                    <button className="hehe">Swiggy Corporate</button>
                    <button className="hehe">Search</button>
                    <button className="hehe">Offers</button>
                    <button className="hehe">Help</button>
                    <button className="hehe">Sign In</button>
                    <Link to="/checkout">
                        <button className="hehe">{`Cart (${counter})`}</button>
                    </Link>
                </div>
            </div>
        </div>
    )
}