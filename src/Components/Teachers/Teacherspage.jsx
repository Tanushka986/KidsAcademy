import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBehance, faDribbble, faFacebook, faGoogle, faVimeo } from '@fortawesome/free-brands-svg-icons';
import React from 'react'
import { Col, Container, Row } from 'react-bootstrap'
import { Link } from 'react-router-dom';
import Banner from '../Home/banner';

 let Icon = [
  {
    icon:faBehance
  },
  {
    icon:faDribbble

  },
  {
    icon:faFacebook
  },
  {
    icon:faGoogle
  },
  {
    icon:faVimeo
  }
 ]

 const teacher_detail = [
  {
    img:"/img/teacher_01.jpg",
    name:"Sains Teacher",
    subname:"Broklyn Doel",
    bgColor:"bg-purple"  
  },
  {
    img:"/img/teacher_02.jpg",
    name:"Sains Teacher",
    subname:"Broklyn Doel",
    bgColor:"bg-red"  
  },
  {
    img:"/img/teacher_03.jpg",
    name:"Sains Teacher",
    subname:"Broklyn Doel",
    bgColor:"bg-orange"  
  },
  {
    img:"/img/teacher_04.jpg",
    name:"Sains Teacher",
    subname:"Broklyn Doel",
    bgColor:"bg-pink"  
  }
 ]
function Teacherspage() {
  return (
    <>
    <Banner props={{heading:"our meet teachers",page:"Teachers"}}/>
    <section id="teacherpage">
        <Container >
            {/*<Row className="mb-4">
                <Col lg={7} className="text-center mx-auto">
                <h2> Meet Our Teachers</h2>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Cupiditate, porro.</p>
                
                </Col>


            </Row>*/}
            <Row>
              {
                teacher_detail.map((item,index)=>{
                  return(
                    <>
                     <Col lg={6} className="p-2">
                 <div>
                      
              <Row>
                 
                  <Col sm={4} className="p-0">
               <img src={item.img} alt={'teacher'} className="img-fluid w-100 h-100"></img>
                </Col>
                 <Col sm={8} className={`p-3 ${item.bgColor}`}>
                 <h4>{item.name} <h6 className="d-inline"></h6>{item.subname}</h4>
                  
                 <div className="">
                {
                  Icon.map((item,index)=>{
                    return <span className="teacher_social_icon"><FontAwesomeIcon icon={item.icon} key={index}/></span>
                  })
                }
                 </div>
                         <p className="my-3">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Aperiam, corporis similique. Odio doloremque debitis eum enim amet dolores, animi nesciunt at, hic velit excepturi corrupti neque beatae, recusandae odit nobis.</p>
                         <Link to={"Teachers"} className="fw-semibbold text-white">View Portfolio</Link>
                </Col>
        

              
             
              </Row>
                 </div>
              
              
              </Col>
                    
                    
                    </>
                    
                   
                  )

                })
              }
             
            </Row>

        </Container>
    </section>
    
    </>
  )
}

export default Teacherspage;