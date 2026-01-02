import React, { useState } from 'react'
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';


const FlightSearchCard = ({ getData,from,to,date}) => {
  
const [UserData,setUserData]=useState({
    from:'',
    to:'',
    date:'',
    cabin_class:'',
    airline:'',
    min_price:''
   


})
const handleChanges =(e) => {
    const {name,value}=e.target

  
    setUserData({...UserData,[name]:value})
}

const handleSubmit=(e)=>{
    e.preventDefault()
    getData()
}

  return (
    <div>

    <Card className='card-design my-3'>
      <Card.Body>
<div className='row'>
  <div className='col-md-6 col-lg-6 col-xl-6 col-sm-12'> 
     <Card.Subtitle className="mb-2 fs-7">Where Would You Want To Go ?</Card.Subtitle>
         <Card.Title className='fs-1'>Book a Flight</Card.Title>
        <img src="https://static.india.com/wp-content/uploads/2021/10/Flights-1.png" className='flight-img' alt='Flight booking illustration'/>
  </div>
        <div className='col-md-6 col-lg-6 col-xl-6 col-sm-12'> 
         <Form onSubmit={(e) => handleSubmit(e)}>
      <Form.Group className="mb-2" controlId="formBasicEmail">
        <Form.Label>From</Form.Label>
        <Form.Control type="text" placeholder="chennai" onChange={handleChanges} value={from} name='from' />
      </Form.Group>

      <Form.Group className="mb-2" controlId="formBasicPassword">
        <Form.Label>To</Form.Label>
        <Form.Control type="text" placeholder="delhi" onChange={handleChanges} value={to} name='to' />
      </Form.Group>

      <Form.Group className="mb-2" controlId="formBasicCheckbox">
        <Form.Label>Date</Form.Label>
        <Form.Control type="date" onChange={handleChanges} value={date} name='date' />
      </Form.Group>
      <Button variant="success" className='w-100  my-4' type="submit">
        Search
      </Button>
    </Form>

  </div>

</div>

       
      </Card.Body>
    </Card>
    </div>
  )
}

export default FlightSearchCard
