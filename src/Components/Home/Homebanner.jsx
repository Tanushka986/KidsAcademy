import Carousel from 'react-bootstrap/Carousel';
import { Link } from 'react-router-dom';


function Homebanner() {
  return (
   <>
   <section id="homebanner">
     <Carousel>
      <Carousel.Item>
        <img src="/img/banner_01.jpg" alt="banner" className="img-fluid w-100" />
        <Carousel.Caption>
         <div className="banner-content">
							<h3>Welcome to KidsAcademy</h3>
							<h2>Best For Education</h2>
							<p>Monotonely principle centered ahitectures through and standards magnetic metrics whereas
								cross functional products.</p>
							<div>
								<Link className="button-default bg-purple">Read More</Link>
						        <Link className="button-default bg-yellow">Buy Now</Link>
							</div>
						</div>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
         <img src="/img/banner_02.jpg" alt="banner" className="img-fluid w-100" />
        <Carousel.Caption>
         <div className="banner-content">
							<h3>Welcome to KidsAcademy</h3>
							<h2>Best For Education</h2>
							<p>Monotonely principle centered ahitectures through and standards magnetic metrics whereas
								cross functional products.</p>
							<div>
								<Link className="button-default bg-purple">Read More</Link>
						        <Link className="button-default bg-yellow">Buy Now</Link>
							</div>
						</div>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
       <img src="/img/banner_03.jpg" alt="banner" className="img-fluid w-100" />
        <Carousel.Caption>
        <div className="banner-content">
							<h3>Welcome to KidsAcademy</h3>
							<h2>Best For Education</h2>
							<p>Monotonely principle centered ahitectures through and standards magnetic metrics whereas
								cross functional products.</p>
							<div>
								<Link className="button-default bg-purple">Read More</Link>
						        <Link className="button-default bg-yellow">Buy Now</Link>
							</div>
						</div>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
   </section>
   
   </>
  );
}

export default Homebanner;