import { useEffect,useState } from "react";
import { useParams } from "react-router";
export default function Search(){
    // const [RestData, setRestData] = useState([]);
    // const {id} = useParams
    // useEffect(()=>{
    //     async function fetchData() {
               
    //         const proxyServer = "https://cors-anywhere.herokuapp.com/"
    //         const swiggyAPI = `https://www.swiggy.com/mapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=28.7040592&lng=77.10249019999999&restaurantId=${id}`;
    //         const response = await fetch(proxyServer+swiggyAPI);
    //         const data = await response.json();
    //         const tempData = data?.data?.cards[5]?.groupedCard?.cardGroupMap?.REGULAR?.cards
    //         const filter = tempData.filter((item)=>'title' in item?.card?.card)
    //         setRestData(filter);
    //     }
    //    fetchData();
    // },[])
    return(
        <div className="w-[60%] container mx-auto flex-col justify-center">
            <input placeholder={`Search for dishes`} className="w-full  my-8 p-3 bg-gray-100 rounded-2xl font-[600]"></input>
        </div>
    )
}