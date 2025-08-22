import { Link } from "react-router"
export default function Header(){
    return(
        <header className="bg-[#ff5200]">
            <div className="flex justify-between container mx-auto  py-8">
                <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/static-assets/images/swiggy_logo_white.png" 
                className="w-40 h-12"></img>
                <div className="text-white text-base flex gap-8 items-center font-bold">
                    <a target="_blank" href="https://www.swiggy.com/corporate/">Swiggy Corporate</a>
                    <a target="_blank" href="https://partner.swiggy.com/login#/swiggy">Partner with us</a>
                    <a href="" className="border border-white px-4 py-3 rounded-2xl">Get the App</a>
                    <a href="" className="bg-black px-4 py-3 rounded-2xl">Sign in</a>
                </div>
            </div>
            <div className="pt-16 pb-8 relative">
                <img className="h-110 w-60 absolute top-0 left-0" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Veggies_new.png"></img>
                <img className="h-110 w-60 absolute top-0 right-0" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Sushi_replace.png"></img>
                <div className="max-w-[60%] text-white font-bold text-5xl container mx-auto text-center ">
                    Order food. Discover best restaurants. Swiggy it!
                </div>
                <div className="flex container max-w-[70%] mx-auto justify-center pt-8 gap-5 font-bold ">
                    <input className="w-[28%] h-15 px-4 border border-white bg-white rounded-2xl" placeholder="Enter your delivery location"></input>
                    <input className="w-[38%] h-15 px-4 border border-white bg-white rounded-2xl" placeholder="Search for restaurant, item or more"></input>
                </div>
            </div>
            <div className="px-2 max-w-[80%] container mx-auto flex">
                <Link to="/restaurant">
                    <img className="h-[100%] w-[100%]" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/faa6d07d-e43c-4aa1-90d8-eda6c14e467d_Food2BU.png"></img>
                </Link>
                <a href="https://www.swiggy.com/dineout">
                    <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/8fa21ee7-affd-43a4-b14d-978c9b372159_DO2BU.png"></img>
                </a>
            </div>
        </header>
    )
}