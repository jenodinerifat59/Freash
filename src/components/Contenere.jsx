import React, { Children } from 'react'

const Contenere = ({className ='',children}) => {
  return (
     <div className={ `max-w-[1320px] mx-auto ${className}`}> 
     {children}
    </div>
  )
}

export default Contenere
