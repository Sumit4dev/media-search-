import { Link } from 'react-router-dom';
const Navbar = () => {
  return (
     <div className=' p-5  bg-[#892be293] flex gap-2 justify-between items-center'>
        <h2 className='text-white text-2xl font-semibold font-[helvetica neue]'>Media Search</h2>
        <div className='text-white font-semibold text-xl flex gap-3'>
          <Link className='cursor-pointer bg-white rounded px-3 py-2 text-[#501C8A] active:scale-95' to={'/'}>Search</Link>
          <Link className='cursor-pointer bg-white rounded px-3 py-2 text-[#501C8A] active:scale-95' to={'/collection'}>Collections</Link>
        </div>
      </div>
  )
}

export default Navbar