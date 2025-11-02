import React from 'react'
import Contenere from '../src/components/Contenere.jsx'
import Image from '../src/components/Image.jsx'
import Bimg from '../src/assets/Image/baner.png'
const Baner = () => {
    return (
        <section className='bg-[#FAE3B6]'>
            <Contenere className='flex justify-between gap-[89px]  pt-[117px] border-x-2 border-b-2 rounded-bl-lg rounded-br-lg'>
                <div className='w-1/2 pl-[88px] '>
                    <h1 className='text-[64px] font-semibold font-pop w-[556px] '> Find The Best Fashion Style <br /> For You</h1>
                    <p className='text-[22px] font-normal w-[531px] font-pop mt-[38px]'>Lorem ipsum dolor sit amet, consectetur <br /> adipiscing elit. Arcu, odio pellentesque mattis <br /> pulvinar felis. At arcu ornare rhoncus,<br /> elementum non viverra. </p>
                        <button className='font-semibold font-pop text-6 bg-black text-[#FFFFFF] px-[91px] py-[25px] mt-[76px] '>SHOP NOW</button>
                </div>
                <div className="w-1/2 mb-[133px] pb-[32px] pr-[88px]"> 
                    <Image src={Bimg} alt='baner'/>
                </div>
            </Contenere>
        </section>
    )
}

export default Baner
