import React from 'react'
import Image from '../src/components/Image.jsx'
import Contener from '../src/components/Contenere.jsx'
import Item from '../src/components/FlexItem.jsx'
import Logo from '../src/assets/Image/logo.png'
import FlexItem from '../src/components/FlexItem.jsx'

const Navebar = () => {
    return (

        <nav className='bg-[#FAE3B6]'>

            <Contener className='flex justify-between items-center pt-[47px]'>
          
                    <div>
                        <Image src={Logo} alt="logo" />
                    </div>
                    <div>
                        <ul className='flex gap-[59px]'>
                            <Item>Men</Item>
                            <Item>Womem</Item>
                            <Item>Kids</Item>
                            <Item>Collection</Item>
                            <Item>Trends</Item>

                        </ul>
                    </div>
                    <div className='flex gap-1'>
                        <button className='border py-2.5 px-7 rounded bg-transparent shadow-2xl'>Login</button>

                        <button className='border py-2.5 px-7 pounded bg-[#FDBB57]'>Sign up</button>
                    </div>
               
            </Contener>
        </nav>

    )
}

export default Navebar
