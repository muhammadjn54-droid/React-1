import React from 'react'
import mebel17 from './assets/Rectangle 928.png'
import mebel18 from './assets/Group 6356113.png'

export default function Section7() {
    return (
        <section className='section7'>
            <div>
                <h1 className='text-5xl font-bold text-white' style={{ marginTop: '30px' }}>Get more discount <br /> Off your order</h1>
                <p className='text-white' style={{ marginTop: '20px' }}>Join our mailing list</p>
                <img className='w-106' style={{ marginTop: '40px' }} src={mebel18} alt="Mailing List" />
            </div>
        </section>
    )
}
