import { useState, useEffect } from "react"
import RestCard from "./RestCard"
import Shimmer from "./Shimmer"
export default function Restaurant(){
    
    const [RestData,setRestData] = useState([])
    useEffect(()=>{
        async function fetchData() {
            const swiggyAPI = "https://www.swiggy.com/dapi/restaurants/list/v5?lat=28.7040592&lng=77.10249019999999&is-seo-homepage-enabled=true";
            const proxyUrl = 'https://cors-anywhere.herokuapp.com/';
            const Response = await fetch(proxyUrl+swiggyAPI);
            const data = await Response.json();
            setRestData(data?.data?.cards[1].card?.card?.gridElements?.infoWithStyle?.restaurants);
            
        }
        fetchData()
    },[])
    console.log(RestData)
    if(RestData.length==0){
        return(
            <Shimmer/>
        )
    }
    
    return(
        <>
            <div className="flex flex-wrap w-[95%] container mx-auto mt-24 gap-5 justify-center">
                {RestData.map((value)=><RestCard key={value?.info?.id} value={value}/>)}
            </div>
        </>
    )
}