
import { Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import { ToastContainer } from 'react-toastify'
import CollectionPage from './pages/CollectionPage'

const App = () => {

  


  return (
    <div className='min-h-screen overflow-y-scroll w-full bg-gray-950 '>
      
      <Routes>
        <Route path='/' element={ <HomePage /> } />
        <Route path='/collection' element={<CollectionPage />} />
      </Routes>

      <ToastContainer />

    </div>

  )
}

export default App