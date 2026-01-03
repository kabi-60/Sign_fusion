import React from 'react'

const Footer = () => {
  return (
  <div className="text-center">
     <a aria-current="page" className="flex items-center justify-center" href="/">
                    <p className="font-bold text-3xl  pb-5">GestureConnect</p>
                </a>

    <span className="block text-sm text-center text-gray-500">©2025 GestureConnect All Rights Reserved.
		Built with 
        <a href="https://flowbite.com"
			className="text-[#2B788B] hover:underline pb-5"> Mern Stack</a> and 
            <a
			href="https://tailwindcss.com" className="text-[#2B788B] hover:underline">Tailwind
			CSS
        </a>.
	</span>

</div>
  )
}

export default Footer