import React from "react";
import Slider from "react-slick";
import profile1 from '../../assets/profile1.jpg';
import profile2 from '../../assets/profile2.jpg';
import profile3 from '../../assets/profile3.jpg';
import profile4 from '../../assets/profile4.jpg';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import {FaStar} from 'react-icons/fa6';
import './Testimonial.css'

const Testimonial = () => {
  //testimonial output section

  const renderTestimonialData = testimonial.map(review => {
    return(
      <div className="card testimon">
        <div className="flex gap-2">
          <div className="profile">
            <img src={review.image} />
          </div>

          <div className="">
            <h4>{review.name}</h4>
            <p>{review.title}</p>
            <span>{Array.from({length:review.rating}, (_ , i) => (
              <FaStar key={i} className="rating-star"/>
            ))}
            </span>
          </div>
        </div>
        <div>
            <p className="para">{review.text}</p>
          </div>
      </div>
    )
  })

  return (
      // testimonial content- section
    <section>
      <div className="wrapper p-block-9 border-btm">
        <div className="text-center middle ">
          <span
            className="sub-text overlay-text middle"
            datatype="Client testimonials">
            Client Testimonials
          </span>
          <h2>
            That Testimonial
            <span className="green-text">
              <br/> Speaks To My Result
            </span>
          </h2>
        </div>

        {/* testimonial slider section */}

      <Slider {...settings} className="mt-5">
         {renderTestimonialData}
      </Slider>
        
      </div>
    </section>
  );
};

export default Testimonial;

// testimonila input section
const testimonial = [
  {
    name: "Leslie Alexander",
    title: "CEO, Software Company",
    image: profile1,
    rating: 5,
    text: "Sed Ut Perspiciatis Unde omnis iste natus error sit voluptatem accusantim document lasthim",
  },
  {
    name: "Dlamne Russell",
    title: "CEO, Plant Shop App",
    image: profile2,
    rating: 5,
    text: "UT enim and minima venium, quis mostem experctions ullam corporis suscipt laberiosam, misi ut aliguid ex na commodi",
  },
  {
    name: "Alex Johnson",
    title: "CEO, Tech innovations",
    image: profile3,
    rating: 4,
    text: "Quis auten vel iure reprehender qui in ea volupate velit esse quam nihil molestiae consequater",
  },
  {
    name: "Emily Carter",
    title: "Founder, EcoMarket",
    image: profile4,
    rating: 3,
    text: "Morque porro quisquam est, qui doloram ipsum quia sit amti, consectetur,adipisc velist",
  },
];

// testimonial slider input section from react-slicks
 var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
   
 };
