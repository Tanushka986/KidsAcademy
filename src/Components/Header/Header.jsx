import {Container,Nav,Navbar,NavDropdown} from 'react-bootstrap';
import { Link } from 'react-router-dom';
import menuData from '../Json/Menu.json';


function Header() {
  return (
    <Navbar expand="lg" className="bg-white">
      <Container>
        {/*<Navbar.Brand href="#home">React-Bootstrap</Navbar.Brand>*/}
        <img src={"/img/logo.png"} alt="logo" className="navbar-brand"></img>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
          {
               menuData.map((item,index)=>{
                if (item.isDropdown == true){
                    return(
                        <>
                        <NavDropdown title={<span className={`fw-bold ${item.textColor}`}>{item.lable}</span>}>
                              {
                                item.Dropdown.map((data,index)=>{
                                    return <Link to={data.link} key={index} className={`fw-bold dropdown-item ${data.textColor}`}>{data.lable}</Link>
                                })
                              }
                        </NavDropdown>
                        </>
                    )
                }
                else{
                    return(
                        <Link to={item.link} key={index} className={`nav-link fw-bold ${item.textColor}`}>{item.lable}</Link>
                    )

                    
                }
               })
          }
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;