import React from 'react'
import { Card, Form, Button } from 'react-bootstrap'

const FilterSection = () => {

  return (
    <div className='h-100'>
      
      <Card className='card-design mt-3 h-100'>
      <Card.Body>
<div className='row'>
    <div className='d-flex justify-content-between align-item-center'>
       <h5>FilterSection</h5>
        <Button variant="primary" size='sm' type="button">
        Reset
      </Button>
      </div>
     
         <Form>
      <Form.Group className="mb-2" controlId="formBasicEmail">
        <Form.Label>cabin class</Form.Label>
   <select class="form-select" aria-label="Default select example">
           <option>Select Cabin Class</option>
           <option value="First Class">First Class</option>
           <option value="Economy">Economy</option>
           <option value="Buisness">Buisness</option>
</select>
      </Form.Group>

      <Form.Group className="mb-2" controlId="formBasicCheckbox">
        <Form.Label>Price</Form.Label>
        <Form.Control type="number" placeholder='Enter Price' name='price' />
      </Form.Group>

      <Form.Group className="mb-2" controlId="formBasicEmail">
        <Form.Label> Select Airline</Form.Label>
   <select class="form-select" aria-label="Default select example">
          <option > Select Airline</option>
           <option value="AirIndia">AirIndia</option>
           <option value="IndiGO">IndiGO</option>
           <option value="Garuda">Garuda</option>
</select>
      </Form.Group>

      <Button variant="success" className='w-100  my-4' type="submit">
        Search
      </Button>
    </Form>

  </div>

       
      </Card.Body>
    </Card>
    </div>
  )
}

export default FilterSection
