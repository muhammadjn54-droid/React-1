import React from 'react'
import CardImg from './cardImg'
import mebel2 from './assets/lui-peng-8NxTrV6i4WQ-unsplash.png'
import mebel3 from './assets/erik-mclean-Ij9nIghkI6k-unsplash.png'
import mebel4 from './assets/sanibell-bv-g01h0WtY22s-unsplash.png'
import mebel5 from './assets/jean-philippe-delberghe-Ry9WBo3qmoc-unsplash.png'


export default function Section3() {
    return (
        <>
            <section className='section3'>
                <div>
                    <h1 className='text-4xl font-bold'>New In <br /> Store Now</h1>
                    <p style={{ marginTop: '75px' }}>Get the latest items immediately <br /> with promo prices</p>
                    <a href=''>Check All</a>
                </div>
                <div className='flex gap-5'>
                    <CardImg img={mebel2} title="Chair" />
                    <CardImg img={mebel3} title="Bed" />
                    <CardImg img={mebel4} title="Cupboard" />
                    <CardImg img={mebel5} title="Lighting" />
                </div>
            </section>
        </>
    )
}
