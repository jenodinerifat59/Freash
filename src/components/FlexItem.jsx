import React from 'react'

const FlexItem = ({className ,children}) => {
    return (
        <div className={`flex ${className}`}>
            {children}
        </div>
    )
}

export default FlexItem
