export default function DineOutCard({value}){
    return(
        <div className="w-[25%] flex flex-shrink-0 rounded-2xl overflow-hidden flex-col">
            <a  href={value?.cta?.link}>
                <div className="relative">
                    <img className="h-45 w-[100%] object-cover" src={`https://media-assets.swiggy.com/swiggy/image/upload/${value?.info?.mediaFiles[0]?.url}`}></img>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                    <div className="flex justify-between pr-3 pl-2 absolute bottom-2 items-center">
                        <p className="font-bold text-white truncate overflow-hidden whitespace-nowrap max-w-[70%] text-xl z-10">{value?.info?.name}</p>
                        <div className="flex font-bold absolute left-66">
                            <img className="w-6 h-6" src="https://www.pngmart.com/files/23/Green-Star-PNG-HD-Isolated.png"></img>
                            <p className="text-white font-bold">{value.info?.rating?.value}</p>
                        </div>
                    </div>
                </div>
                <div className="p-2 text-[rgba(2, 6, 12, 0.6)] font-[200] text-ms">
                    <div className="flex justify-between">
                        <p>{value?.info?.cuisines}</p>
                        <p>{value?.info?.costForTwo}</p>
                    </div>
                    <div className="flex justify-between">
                        <p>{value?.info?.locality}</p>
                        <p>{value?.info?.locationInfo?.distanceString}</p>
                    </div>
                    <div>
                        <img src={value?.info?.offerInfoV2?.othersOffer?.logo?.logo}></img>
                    </div>
                </div>
            </a>
        </div>

    )
}