import React from 'react'
import MediaCard from './card'
import BasicButtons from './buttons'

export default function Section1() {
    return (
        <>
            <section className='section1'>
                <header className='flex justify-between items-center'>
                    <h1 className='text-3xl text-white font-bold' style={{ marginLeft: '95px' }}>FurniShop</h1>
                    <menu className='text-white flex'>
                        <p>Home</p>
                        <p>About</p>
                        <p>Features</p>
                        <p style={{ marginRight: '120px' }}>Contact</p>
                    </menu>
                </header>
                <div className='text-center'>
                    <h1 className='font-bold text-6xl text-white' style={{ marginTop: '130px' }}>Creative Home Simpify your <br /> Furniture</h1>
                    <p className=' text-white' style={{ marginTop: '30px' }}>Do i have consent to record this meeting gain locaion, root-and- <br />branch, review, nor game plan who’s the goto</p>
                    <BasicButtons value='Shop Now' />
                </div>
                <div className='box'>
                    <div>
                        <h1>7</h1>
                        <p>Year <br /> Experience</p>
                    </div><hr />
                    <div>
                        <h1>2</h1>
                        <p>Opened in <br /> the country</p>
                    </div><hr />
                    <div>
                        <h1>10k+</h1>
                        <p>Furniture <br /> sold</p>
                    </div><hr />
                    <div>
                        <h1>260+</h1>
                        <p>Variant <br /> Furniture</p>
                    </div>
                </div>
            </section>
        </>
    )
}
