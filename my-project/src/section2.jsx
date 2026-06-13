import React from 'react'
import mebel1 from './assets/image.png'
import Component1 from './component1'

export default function Section2() {
    return (
        <section className='section2' style={{ marginTop: '47px' }}>
            <img className='h-120' style={{ borderRadius: '10px' }} src={mebel1} alt="" />
            <div>
                <h1 className='text-4xl font-bold'>We Create your home <br /> More aestetic</h1>
                <p style={{ fontSize: '18px', marginTop: '22px' }}>Furnitre power is a software as services for multiperpose <br /> business management system, </p>
                <div>
                    <Component1 text='Valuation Services' />
                    <Component1 text='Development of Furniture Modelss' />
                </div>
            </div>
        </section>
    )
}
