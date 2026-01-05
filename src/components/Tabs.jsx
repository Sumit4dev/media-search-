import { useDispatch, useSelector } from "react-redux"
import { setActiveTab } from "../redux/features/searchSlice.js";

const Tabs = () => {
  
  const tabs = ['photos', 'videos' ]

  const dispatch = useDispatch();
  const activeTab = useSelector((state)=>state.search.activeTab);
  

  return (
    <div className="text-white flex gap-5 p-10">
      {
        tabs.map((tab,idx)=>{
          
          return <button onClick={()=>{
            dispatch(setActiveTab(tab))
          }} className={` ${activeTab === tab ? 'bg-red-400':'bg-gray-600'} px-5 py-2 rounded uppercase cursor-pointer active:scale-95 transition`} key={idx}>{tab}</button>
        })
      }
    </div>
  )
}

export default Tabs