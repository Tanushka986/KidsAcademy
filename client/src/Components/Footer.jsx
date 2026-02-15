import React from 'react'
import { Link } from 'react-router-dom';
import { assets } from '../assets/image/assets';

const Footer = () => {
  return (
    <div className="flex items-center justify-between gap-4 px-4 lg:px-44 py-3">
      <Link to={"/"}>
      <img src={assets.logo} alt="logo" width={150}>
      </img>
      </Link>
      <p className="flex-1 border-l border-gray-400 pl-4 text-sm text-gray-500 max-sm:hidden">Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem, praesentium.</p>
      <div className="flex gap-1">
        <img src={assets.facebook_icon} width={40} alt="social_icon"></img>
          <img src={assets.twitter_icon} width={40} alt="social_icon"></img>
            <img src={assets.google_plus_icon} width={40} alt="social_icon"></img>
      </div>
    </div>
  )
}

export default Footer;