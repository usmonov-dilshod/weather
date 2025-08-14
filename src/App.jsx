import { useDispatch, useSelector } from 'react-redux'
import Navbar from './components/Navbar/Navbar'
import Current from './components/Current/Current';
import { getLatLon } from './store/features/weather';
import { useEffect } from 'react';
import Daily from './components/Daily/Daily';
import { images } from './assets/image';

const App = () => {
  const {errorInfo, weather} = useSelector((state)=> state.weather);
  const dispatch = useDispatch()
  useEffect(()=>{
    dispatch(getLatLon('Tashkent'))
  }, [])
  // console.log(errorInfo);
  return (
    <div className='container'>
      <Navbar/>
      {
        errorInfo ? <h2>{errorInfo}</h2> :
        weather ? 
        <>
          <Current/> 
          <Daily/>
        </>
        :
        <div className="loading">
          <img src={images.loading} alt="" />
        </div>
      }
    </div>
  )
}

export default App