import { faBehance, faDribbble, faFacebook, faGoogle, faPinterest, faSkype, faVimeo } from '@fortawesome/free-brands-svg-icons';
import { faClock, faHome, faPhone, faRss } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React from 'react'
import { Col, Container, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';

let topheader = [
  {
    pic:faPhone,
    title:"phone : 456 678 5432"
  },
   {
    pic:faClock,
    title:"Openine Time : 9:30am-5:30am"
  },
   {
    pic:faHome,
    title:"Address : Labartisan 1205 Newyork"
  }
   
]

let socialmedia = [
 {
  icon:faFacebook,
  link:'https://www.facebook.com/'
 },
 {
  icon:faGoogle,
  link:'https://www.google.com/'
 },
 {
  icon:faBehance,
  link:'https://www.facebook.com/'
 },
 {
  icon:faDribbble,
  link:'https://www.google.com/'
 },
 {
  icon:faVimeo,
  link:'https://www.facebook.com/'
 },
 {
  icon:faPinterest,
  link:'https://www.google.com/'
 },
 {
  icon:faRss,
  link:'https://www.facebook.com/'
 }
 
]




function Topheader() {
  return (
     <>
     <section id="Topheader" className="bg-purple d-none d-lg-block text-white">
      <Container fluid className="px-5">
        <Row className="px-xl-5">
         
          {
            topheader.map((item,index)=>{
              return <>
              <Col sm={"auto"} key={index}>
                 <FontAwesomeIcon icon={item.pic}/>
                 <span className="ms-1">{item.title}</span>
              </Col>
           
              </>
            })
          }
          
           <Col className="ms-auto col-auto icon"> 
            {
              socialmedia.map((item,index)=>{
             
               return  <span className="socialicon pe-1" key={index}>
                <Link to={item.link}>
               <FontAwesomeIcon icon={item.icon}/>
               </Link>
               </span>
              })
            } 
           </Col>
          
          

   
             
        </Row>
      </Container>
        
     </section>
     
     
     </>
  )
}

export default Topheader;