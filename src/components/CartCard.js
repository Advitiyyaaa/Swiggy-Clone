export default function CartCard({value}){
    return(
        <div className="flex my-6 items-center gap-10 bg-gray-100 py-4 justify-between rounded-2xl px-3 relative">
            <p className="max-w-[40%]">{value?.name}</p>
            <div className={` text-green-600 py-1 px-1 bg-white font-bold shadow-md flex rounded-xl absolute left-[45%]`}>
                    <button className="px-2">-</button>
                    <span className={`${value.quantity>=10?"px-1":"px-2"}`}>{value.quantity}</span>
                    <button className="px-2">+</button>
            </div>
            <p>{"₹"+((value?.price?value?.price/100:value?.defaultPrice/100)*value.quantity)}</p>
        </div>
    )
}