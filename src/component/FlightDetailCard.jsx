
import { Card } from 'react-bootstrap'
import { BsThreeDots } from "react-icons/bs";

const FlightDetailCard = () => {

  return ( 
    <div>
      <Card className='mx-2'>
      <Card.Body>
        <div className='d-flex justify-content-between align-items-center mb-2'>
         <Card.Title className='text-primary fs-6 mb-0'><time>4.35PM</time> - <time>1.35AM</time></Card.Title>
         <span><BsThreeDots /></span>
        </div>
        <div>
             <div className='d-flex align-items-center justify-content-between'>
            <div className='d-flex align-items-center gap-3'>
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQK7epdF2WQIl9RVp9rewnfZELhfrRnfhZ57Q&s" alt="flight" width={50} className='rounded-circle' />
                <div>
                    <h5 className='mb-1'>Garuda INA</h5>
                    <p className='mb-1 text-success'>AMS. SIN. CGK</p>
                </div>
            </div>
            <div>
                    <h5 className='mb-1'>INR 1000</h5>
                    <p className='mb-1 text-secondary fs-6'>price</p>
            </div>
        </div>
        </div>
      </Card.Body>
    </Card>
    </div>
  )
}

export default FlightDetailCard
