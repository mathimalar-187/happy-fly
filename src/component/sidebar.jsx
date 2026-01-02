import React from 'react'


const Sidebar = () => {
  return (
    <div class='sidebar'>
    
    
      <div className='d-flex flex-column align-items-center justify-content-between h-100'>
        <div className='w-100'>
          <h5 className='py-3 text-center'>HAPPY FLY</h5>
          <nav className='sidebar-links w-100'>
        <ul>
        <li className='active'><a href='#'>HOME</a></li>
        <li><a href="#">TICKET</a></li>
        <li><a href="#">SCHEDULE</a></li>
        <li><a href="#">HISTORY</a></li>
        <li><a href="#">SUPPORT</a></li>
        </ul>
      
      </nav>
        </div>
       <nav className='sidebar-links'>
        <ul>
        <li><a href='#'>SETTING</a></li>
      </ul>
       </nav>

      </div>

    
    </div>
    
  )
}

export default Sidebar;
