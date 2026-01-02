import React from 'react'
import Sidebar from "../component/sidebar";
import Main from '../component/Main';

const Homepage = () => {
  return (
    <div>
        {/*sidebar*/}
        <div className='d-flex gap-3'>
        <Sidebar />
        <div className='main-container'>
      <Main/>
        </div>
        </div>
       
        {/*main*/}
        {/*filter*/}
      
    </div>
  )
}

export default Homepage;
