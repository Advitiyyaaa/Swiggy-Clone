export default function FoodCard({value}){
    return(
        <div className="flex-shrink-0 items-center">
            <a href={value?.action?.link}>
                <img className="w-40 h-42 object-cover" src={`https://media-assets.swiggy.com/swiggy/image/upload/${value?.imageId}`}></img>
            </a>
        </div> 
    )
}