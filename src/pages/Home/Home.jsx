import React from 'react'
import Navbar from '../../components/shared/Navbar/Navbar'
import Footer from '../../components/shared/Footer/Footer'
import Brand from '../../components/pages/Home/Brand'
import Maximize from '../../components/pages/Maximize/Maximize'
import Rocket from '../../components/pages/Rocket/Rocket'
import Reduce from '../../components/pages/Reduce/Reduce'
import Fast from '../../components/pages/Fast/Fast'
import Market from '../../components/pages/Market/Market'
import Powerful from '../../components/pages/Powerful/Powerful'
import Sponsor from '../../components/pages/Sponsor/Sponsor'
import Subscribe from '../../components/pages/Subscribe/Subscribe'
import Client from '../../components/pages/Client/Client'
import Plans from '../../components/shared/Plans/Plans'

const Home = () => {
  return (
    <div>
        <Navbar />
        <Brand />
        <Maximize />
        <Rocket />
        <Reduce />
        <Fast />
        <Market />
        <Powerful />
        <Sponsor />
        <Plans />
        <Client />
        <Subscribe />
        <Footer />
    </div>
  )
}

export default Home