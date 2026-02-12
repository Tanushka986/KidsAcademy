import React from 'react'
import { Link } from 'react-router-dom'
import Banner from '../Home/banner'
import Teachers from '../Home/Teachers'
import Facility from '../Home/Facility'

function Classes({props}) {
  return (
    <>
   <Banner props={{heading:"classses Our KidsAcademy",page:"classes Us"}}/>
   <Facility/>
   <Teachers/>
    </>
  )
}

export default Classes