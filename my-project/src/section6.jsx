import React from 'react'
import Chelovek from './assets/Ellipse 202.png'
import Chelovek1 from './assets/Frame 6356010.png'
import Chelovek2 from './assets/Frame 6356009.png'
import mebel16 from './assets/Rectangle 925.png'


export default function Section6() {
    return (
        <section className='section6'>
            <div>
                <h1 className='text-4xl font-bold' style={{ marginTop: '30px' }}>What people are saying about us</h1>
                <div style={{ display: 'flex', alignItems: 'center', marginTop: '30px' }}>
                    <img style={{ height: '65px' }} src={Chelovek} alt='Chelovek' />
                    <img style={{ marginLeft: '20px', height: '43px' }} src={Chelovek1} alt='Chelovek1' />
                </div>
                <p style={{ marginTop: '30px' }}>“They are have a perfect touch for make something so <br /> professional ,interest and useful for a lot of people .”</p>
                <img style={{ marginTop: '30px', height: '70px' }} src={Chelovek2} alt='Chelovek2' />
            </div>
            <img src={mebel16} alt='Mebel16' />
        </section>
    )
}
