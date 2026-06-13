import React from 'react'
import galochka from './assets/Ic_chechlist.svg'

export default function Component1(props) {
  return (
    <>
        <div className='flex items-center' style={{marginTop:'22px'}}>
            <img src={galochka} alt="" />
            <h2 style={{marginLeft:'15px', fontWeight:'700', fontSize:"18px"}}>{props.text}</h2>
        </div>
        <p style={{fontSize:'16px', marginLeft:'47px'}}>Sometimes features require a short description.  This can be detailed <br /> description</p>
    </>
  )
}
