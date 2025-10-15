import React from 'react'
import Hero from '../components/parts/Hero'
import BrandMarque from '../components/parts/BrandMarque'
import PersonalShoping from '../components/parts/PersonalShoping'
import GrowingBrands from '../components/parts/GrowingBrands'
import WorksWith from '../components/parts/WorksWith'
import CenterComand from '../components/parts/CenterComand'
import Footer from '../components/parts/Footer'
import PeopleMarque from '../components/parts/PeopleMarque'

const Home = () => {
  return (
    <div className='w-full min-h-screen'>
        <Hero/>
        <BrandMarque/>
        <PersonalShoping/>
        <GrowingBrands/>
        <WorksWith/>
        <CenterComand/>
        <PeopleMarque/>
        <Footer/>

    </div>
  )
}

export default Home
