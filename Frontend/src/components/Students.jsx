import React from 'react'

const Students = ({name,age}) => {   // also props can be passed as an object and destructured in the parameter itself.
  return (
    <>
    <div> Students </div>
    <h4>Hello This is  {name} and age is {age}</h4>  
    
    </>
  )
}

export default Students
