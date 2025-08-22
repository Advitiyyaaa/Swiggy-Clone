import ItemCard from "./ItemCard"
import { useState } from "react";
export default function MenuCard({menuItems,foodSelected}){
    const [isOpen,setIsOpen] = useState(true);

    function clickHandle(){
        isOpen===true ? setIsOpen(false):setIsOpen(true)
    }
    if(!isOpen){
        return(
            <>
                <div className="flex justify-between items-center">
                    <h2 className="text-2xl font-bold my-8">{menuItems?.title}</h2>
                    <button className="text-2xl font-bold" onClick={clickHandle}>{isOpen===true ?'⌄' : '^'}</button>
                </div>
                <div className="h-4 bg-gray-100"></div>
            </>
        )
    }

    if('categories' in menuItems){
        return(
            <div className="w-full">
                <div className="flex justify-between items-center">
                    <h2 className="text-2xl font-bold my-8">{menuItems?.title}</h2>
                    <button className="text-2xl font-bold" onClick={clickHandle}>{isOpen===true ?'⌄' : '^'}</button>
                </div>
                <div>
                    {
                        menuItems?.categories?.map((items)=><ItemCard key={items?.title} items={items?.card?.info} foodSelected={foodSelected}></ItemCard>)
                    }
                </div>
                <div className="h-4 bg-gray-100 mt-4"></div>
            </div>
        )
    }
    if (foodSelected === "veg") {
            return(
                <div className="w-full">
                    <div className="flex justify-between items-center">
                        <h2 className="text-2xl font-bold my-8">{menuItems?.title}</h2>
                        <button className="text-2xl font-bold" onClick={clickHandle}>{isOpen===true ?'⌄' : '^'}</button>
                    </div>
                    <div>
                        {
                            menuItems?.itemCards?.filter((food)=> "isVeg" in food?.card?.info).map((items)=><ItemCard key={items?.card?.info?.id} items={items?.card?.info}></ItemCard>)
                        }
                    </div>
                    <div className="h-4 bg-gray-100 mt-4"></div>
                </div>
            )
    }
    
    if (foodSelected === "nonveg") {
            return(
                <div className="w-full">
                    <div className="flex justify-between items-center">
                        <h2 className="text-2xl font-bold my-8">{menuItems?.title}</h2>
                        <button className="text-2xl font-bold" onClick={clickHandle}>{isOpen===true ?'⌄' : '^'}</button>
                    </div>
                    <div>
                        {
                            menuItems?.itemCards?.filter((food)=>!("isVeg" in food?.card?.info)).map((items)=><ItemCard key={items?.card?.info?.id} items={items?.card?.info}></ItemCard>)
                        }
                    </div>
                    <div className="h-4 bg-gray-100 mt-4"></div>
                </div>
            )
    }

    return(
        <div className="w-full">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold my-8">{menuItems?.title}</h2>
                <button className="text-2xl font-bold" onClick={clickHandle}>{isOpen===true ?'⌄' : '^'}</button>
            </div>
            <div>
                {
                    menuItems?.itemCards?.map((items)=><ItemCard key={items?.card?.info?.id} items={items?.card?.info}></ItemCard>)
                }
            </div>
            <div className="h-4 bg-gray-100 mt-4"></div>
        </div>
    )
}