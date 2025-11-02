import React from 'react'
import Contenere from '../src/components/Contenere'
import FlexItem from '../src/components/FlexItem'
import Image from '../src/components/Image'
import Collection1 from '../src/assets/Image/Collection1.png'
import Collection2 from '../src/assets/Image/Collection2.png'
import Collection3 from '../src/assets/Image/Collection3.png'
const Collection = () => {
  return (
    <div className='bg-[#FAE3B6]'>
      <section >
        <Contenere className='bg-white' >
            <h2 className='font-bold font-frank text-[64px] pt-[217px] text-center'>New Collection</h2>
            <FlexItem className='justify-between mt-[106px] box-border '>
               <div className="relative">
                 <Image src={Collection1} alt="Sweater" />
                 <button className='bg-white border rounded-xl text-2xl font-normal px-[108px] py-2.5  absolute bottom-[43px] left-[21px]'>Sweater</button>
               </div>
                <div className="relative ">
                    <Image src={Collection2} alt='Jeans'/>
                     <button className='bg-white border rounded-xl text-2xl font-normal px-[108px] py-2.5  absolute bottom-[43px] left-1 w-29/30'>Jeans</button>
                </div>
                <div className="relative"> 
                    <Image src={Collection3} alt="Baskets" />
                    <button className='bg-white border rounded-xl text-2xl font-normal px-[108px] py-2.5  absolute bottom-[43px] left-[21px]'>Baskets</button>
                </div>
            </FlexItem>
        </Contenere>
      </section>
    </div>
  )
}

export default Collection
