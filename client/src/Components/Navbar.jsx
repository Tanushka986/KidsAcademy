import React from 'react'
import { Link } from 'react-router-dom';
import { assets } from '../assets/image/assets';
import { useClerk,useUser,UserButton } from '@clerk/clerk-react'

const Navbar = () => {
  {/*}
   // const {openSignIn}=useClerk()
    const {openSignUp}=useClerk()
    const {isSignedIn,user}=useUser()
  return (
    <>
      <div className="flex items-center justify-between mx-4 py-3 lg:mx-44">
        <Link to={"/"}>
                <img src={assets.logo} className="w-22 sm:w-44"></img><a aria-current="page" class="group relative block overflow-hidden text-white" href="/">
  <div class="transition-transform duration-300 ease-out group-hover:-translate-y-full">
    Home
  </div>
  
  <div class="absolute inset-0 translate-y-full transition-transform duration-300 ease-out group-hover:translate-y-0 group-hover:text-[#e8602e]">
    Home
  </div>
</a>
        
        </Link>
        {/*<button className="bg-zinc-800 text-white flex item-center gap-2 px-2 py-2 sm:px-8 text-sm  rounded-full sm:py-3">Get started
          <img src={assets.arrow_icon} className="w-3 sm:w-4"></img>
        </button>*/}
      {/*</div>
        {/* <button className='bg-zinc-800 text-white flex items-center gap-4 px-2 py-2 sm:px-8 sm:py-3 text-sm rounded-full'onClick={()=>openSignIn({})}>
              Get Started <img src={assets.arrow_icon} className='w-3 sm:w-4' />
            </button> */}
            {/*
              isSignedIn
              ?<div><UserButton/></div>
              :<button className='bg-zinc-800 text-white flex item-center gap-2 px-2 py-2 sm:px-8 sm:py-3 text-sm rounded-full'onClick={()=>openSignUp({})}>
              Get Started <img src={assets.arrow_icon} className='w-3 sm:w-4' />
            </button>*/}
           /* }
    
    </>
  )*/
 // const {openSignIn}=useClerk()
   const {openSignUp}=useClerk()
   const {isSignedIn,user}=useUser()
   return (
     <div className='flex items-center justify-between mx-4 py-3 lg:mx-44'>
       <Link to={'/'} >
         <img src={assets.logo} className='w-32 sm:w-44 ' alt='logo' />
       </Link>
       {/* <button className='bg-zinc-800 text-white flex items-center gap-4 px-2 py-2 sm:px-8 sm:py-3 text-sm rounded-full'onClick={()=>openSignIn({})}>
         Get Started <img src={assets.arrow_icon} className='w-3 sm:w-4' />
       </button> */}
       {
         isSignedIn
         ?<div><UserButton/></div>
         :<button className='bg-zinc-800 text-white flex items-center gap-4 px-2 py-2 sm:px-8 sm:py-3 text-sm rounded-full'onClick={()=>openSignUp({})}>
         Get Started <img src={assets.arrow_icon} className='w-3 sm:w-4' />
       </button>
       }
     </div>
   )
}

export default Navbar;
