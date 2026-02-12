import React from 'react'
import Banner from '../Home/banner'
import Facility from '../Home/Facility'
import Teachers from '../Home/Teachers'

function About() {
  return (
   <>
   <Banner props={{heading:"About Our KidsAcademy",page:"About Us"}}/>
   <Facility/>
   <Teachers/>
   </>
  )
}

export default About