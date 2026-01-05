import { useSelector } from 'react-redux'
import Navbar from '../components/Navbar'
import CollectionCard from '../components/CollectionCard'

const CollectionPage = () => {

  const collection = useSelector(state => state.collection.items)
 
  return (
    <>
    <Navbar />
    <div className='text-white w-full p-5 mt-5 flex flex-wrap gap-5 justify-center'>
      
      {collection.map((item ,id)=>{
        return <div key={id}>
          <CollectionCard item={item} />
        </div>
      })}

    </div>
    </>
  )
}

export default CollectionPage