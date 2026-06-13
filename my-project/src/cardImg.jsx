import React from 'react'

export default function CardImg(props) {
  return (
    <>
        <div className='cardImg' style={{backgroundImage: `url(${props.img})`}}>
            <h1>{props.title}</h1>
        </div>
    </>
  )
}
