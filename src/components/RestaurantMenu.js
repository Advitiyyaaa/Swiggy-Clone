import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import MenuCard from "./MenuCard";

export default function RestaurantMenu(){
   
    let {id} = useParams();
    console.log(id);

    const [RestData, setRestData] = useState([]);
    const [selected, setSelected] = useState(null)

    useEffect(()=>{
    
        async function fetchData() {
           
           const proxyServer = "https://cors-anywhere.herokuapp.com/"
           const swiggyAPI = `https://www.swiggy.com/mapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=28.7040592&lng=77.10249019999999&restaurantId=${id}`;
           const response = await fetch(proxyServer+swiggyAPI);
           const data = await response.json();
           const tempData = data?.data?.cards[5]?.groupedCard?.cardGroupMap?.REGULAR?.cards
           const filter = tempData.filter((item)=>'title' in item?.card?.card)
           setRestData(filter);
        }
   
        fetchData();
       },[])

       console.log(RestData);

    return(
        <>
            <div className="w-[60%] container mx-auto flex-col justify-center">
                <div>
                    <Link to={`/city/delhi/${id}/search`}>
                        <input placeholder="Search for dishes" className="w-full text-center my-8 p-3 bg-gray-100 rounded-2xl font-[600]"></input>
                    </Link>
                </div>
                <div>
                    <button className={`my-4 text-l font-bold shadow-md rounded-2xl px-4 py-2 ${selected==="veg"?"bg-green-500":"bg-gray-300"}`} onClick={()=>selected==="veg"?setSelected(null):setSelected("veg")}>Veg</button>
                    <button className={`my-4 text-l font-bold shadow-md rounded-2xl px-4 py-2 ml-2 ${selected==="nonveg"?"bg-red-500":"bg-gray-300"}`} onClick={()=>selected==="nonveg"?setSelected(null):setSelected("nonveg")}>Non-Veg</button>
                </div>
                {
                    RestData?.map((menuItems)=><MenuCard key={menuItems?.card?.card?.title} menuItems={menuItems?.card?.card} foodSelected={selected}></MenuCard>)
                }
            </div>
        </>
    )

}