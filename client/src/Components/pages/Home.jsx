import React from 'react'
import Heading from '../Heading';

import Hero from '../Hero';
import Steps from '../Steps';
import UploadSection from '../UploadSection';
import Testimonials from '../Testimonials';
import ImageSlide from '../ImageSlide';

function Home() {
  return (
    <>
    
      <Hero/>
      <Steps/>
         <ImageSlide/>
      <UploadSection/>
   
      <Testimonials/>
   
    
    </>
     
   
  )
}

export default Home;