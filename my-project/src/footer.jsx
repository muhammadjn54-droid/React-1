import React from 'react'
import logo1 from './assets/Medium.png'
import logo2 from './assets/Medium1.png'
import logo3 from './assets/Medium2.png'
import logo4 from './assets/Medium3.png'

export default function Footer() {
    return (
        <footer className='footer'>
            <div className='footer-content'>
                <h1 className='text-4xl font-bold'>FurniShop</h1>
                <div className='flex'>
                    <img style={{ marginLeft: '20px' }} src={logo1} alt="Logo 1" />
                    <img style={{ marginLeft: '25px' }} src={logo2} alt="Logo 2" />
                    <img style={{ marginLeft: '25px' }} src={logo3} alt="Logo 3" />
                    <img style={{ marginLeft: '25px' }} src={logo4} alt="Logo 4" />
                    <img style={{ marginLeft: '25px' }} src={logo1} alt="Logo 5" />
                </div>
            </div>
            <div className='footer-links'>
                <div>
                    <h1>Our Products</h1>
                    <p>The Support Suite</p>
                    <p>The Sales Suite</p>
                    <p>Support</p>
                    <p>Guide</p>
                </div>
                <div>
                    <h1>Top Features</h1>
                    <p>Ticketing System</p>
                    <p>Knowledge Base</p>
                    <p>Knowledge Base</p>
                    <p>Help Desk Software</p>
                </div>
                <div>
                    <h1>Resources</h1>
                    <p>Product Support</p>
                    <p>Request Demo</p>
                    <p>Library</p>
                    <p>Peoplepower Blog</p>
                </div>
                <div>
                    <h1>Company</h1>
                    <p>About Us</p>
                    <p>Press</p>
                    <p>Investors</p>
                    <p>Events</p>
                </div>
                <div>
                    <h1>Favourite Things</h1>
                    <p>For Enterprise</p>
                    <p>For Startups</p>
                    <p>For Benchmark</p>
                    <p>For Small Business</p>
                </div>

            </div>
            <h1 className='text-[17px] text-center text-white' style={{ marginTop: '100px' }}>© NameBrand 2022 - All Rights Reserved</h1>
        </footer>
    )
}
