import { faBuildingColumns } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React from 'react'
import { Col, Container, Row } from 'react-bootstrap';







function Facility() {

let Facility =[
  {
    icon:faBuildingColumns,
    title:"Active Learning",
    subtitle:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit, asperiores",
    bgColor:"bg-red",
    textColor:"text-red"
  },
   {
    icon:faBuildingColumns,
    title:"Active Learning",
    subtitle:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit, asperiores",
      bgColor:"bg-yellow",
    textColor:"text-yellow"
  },
   {
    icon:faBuildingColumns,
    title:"Active Learning",
    subtitle:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit, asperiores",
      bgColor:"bg-pink",
    textColor:"text-pink"
  },
   {
    icon:faBuildingColumns,
    title:"Active Learning",
    subtitle:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit, asperiores",
      bgColor:"bg-orange",
    textColor:"text-orange"
   }
]




  return (
    <>
    <section id="facility">
        <Container className="py-5 my-5">
               <Row className="">
              
                {
                  Facility.map((item,index)=>{
                    return (
                      <>
                        <Col lg={3} md={6} sm={12} className="text-center d-flex " key={index}>
                             <div className="">
                    <div><span className={`facility_icon text-white mb-3 ${item.bgColor}`}>
                  <FontAwesomeIcon icon={item.icon}/>
                  </span></div>
                  <h3 className={`fw-bold ${item.textColor}`}>{item.title}</h3>
                  <p className="text-gray">{item.subtitle}</p>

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

export default Facility;