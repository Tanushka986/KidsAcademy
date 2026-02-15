import React from 'react'
import Heading from './Heading';
import UploadButton from './UploasButton'



const UploadSection = () => {
  
  return (
    <div className='pb-16'>
      <Heading Heading={'See the magic. Try now'}/>
      <div className="text-center mt-16">
        <UploadButton btntext={""}/>
      </div>
    </div>
  )
}

export default UploadSection;