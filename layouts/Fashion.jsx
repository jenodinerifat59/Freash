import React from 'react'
import FlexItem from '../src/components/FlexItem'
import Image from '../src/components/Image.jsx'

import Fimg from '../src/assets/Image/Fashion.png'
import Contenere from '../src/components/Contenere'
import Revimg from '../src/assets/Image/Rec.png'
const Fashion = () => {
  return (
    <div className='bg-[#FAE3B6]'>
      <section>
        <Contenere className='pt-[236px] bg-white ' >
          <div>
            <FlexItem className='gap-[127px]'>
             <div className='max-w-[660px]'>
               <Image src={Fimg} alt='Fashion Image'  className='mb-[335px]'/>
             </div>
             <div className='w-1/2'>
            <h2 className='font-frank font-bold text-[64px]  mt-[71px]  text-black'>Best Fashion <br />
              Since 2010</h2>
            <p className='font-pop font-semibold text-2xl mt-[63px] max-w-[443px]'>Lorem ipsum dolor sit amet, <br /> consectetur adipiscing elit. Arcu, <br /> odio pellentesque mattis pulvinar <br /> felis. At arcu ornare rhoncus, <br /> elementum non viverra. </p>
            <Image src={Revimg} alt='Reviews'/>
          </div>
            </FlexItem>
          </div>
          
        </Contenere>
      </section>
    </div>
  )
}

export default Fashion
