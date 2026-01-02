import React, { useState } from 'react'
import axios from 'axios'
import FlightSearchCard from './FlightSearchCard'
import FlightDetailCard from './FlightDetailCard'
import FlightDetailSlighter from './FlightDetailSlighter'
import FilterSection from './FilterSection'

const Main = () => {
const [UserData,setUserData]=useState({
    from:'',
    to:'',
    date:'',
    cabin_class:'',
    airline:'',
    min_price:""

})











  const [Flights, setFlights] = useState([]);
  

const getApiData = async (from,to,date) =>{
  try {
    const response = await axios.get(`https://localhost:3000/api/flights?from=${from}&to=${to}&date=${date}`);
    setFlights(response.data)
    
  }
  catch (error) {
    console.error('Error fetching flight data:', error)
    
  }
}

const handleChange = (e) =>{
  const { name, value } = e.target;

  setUserData((prev) => ({
    ...prev,
    [name]: value,
  }));  
}



  
  return (
    <div className='row'>
      <div className='col-md-8 col-lg-8 col-xl-8 col-sm-12'>
        <FlightSearchCard  getData={getApiData} handleChanges={handleChange} from={UserData.from} to={UserData.to} date={UserData.date} />
        <div className='my-3'>
          <div className='d-flex align-item-center justify-content-between gap-3'>
            <div>
               <p className='mb-1'>From</p>
               <h4 className='mb-1'>Chennai</h4>
               <p className='mb-1'>KAA</p>
            </div>
            <hr className='flex-fill'style={{borderStyle: 'dashed color:dark black'}} />
            <div className='text-end'>
               <p className='mb-1'>To</p>
               <h4 className='mb-1'>Delhi</h4>
               <p className='mb-1'>DEL</p>
            </div>
          </div>
        </div>
 
        
        <div>
        <FlightDetailSlighter />
      </div>
    </div>
    <div className='col-md-4 col-lg-4 col-xl-4 col-sm-12'>
      <FilterSection />
    </div>
    </div>
  )
}

export default Main
