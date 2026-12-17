import React from 'react'
import './pricing.scss'
import Navbar from '../../components/shared/Navbar/Navbar'
import Footer from '../../components/shared/Footer/Footer'
import Subscribe from '../../components/pages/Subscribe/Subscribe'
import Client from '../../components/pages/Client/Client'
import Plans from '../../components/shared/Plans/Plans'

const PricingPage = () => {
  return (
    <div className='pricing'>
        <Navbar />
        <Plans />
        <Client />
        <Subscribe />
        <Footer />
    </div>
  )
}

export default PricingPage