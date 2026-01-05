import { useDispatch } from "react-redux";
import { removeCollections, removeToast } from "../redux/features/collectionSlice";

const CollectionCard = ({item}) => {

  const dispatch = useDispatch();

  const removeFromCollection = (item) =>{
      dispatch(removeCollections(item))
      dispatch(removeToast())
    }


  return (
    <div className='w-[18vw] relative h-80  bg-white rounded-lg overflow-hidden '>
      <a className="h-full"  target="_blank" href={item.src}>
      {item.type === 'photo' ? <img className="w-full h-full object-cover object-center" src={item.src} alt={item.title} />:''}
      {item.type === 'video' ? <video className="w-full h-full object-cover object-center" src={item.src} autoPlay loop muted controls />:''}
      </a>
      <div id="bottom" className="w-full flex justify-between items-center gap-3 px-4 py-10 absolute bottom-0 text-white ">
         <h2 className="text-[17px] h-14 overflow-hidden  font-semibold capitalize">{item.title}</h2>
         <button
         onClick={()=>{
          removeFromCollection(item)
         }}
         className="bg-indigo-600 text-white active:scale-95 rounded cursor-pointer px-3 py-2 font-medium">Remove</button>
      </div>
    </div>
  )
}

export default CollectionCard