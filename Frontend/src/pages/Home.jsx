
import React from 'react'
import CategoryList from '../components/CategoryList'
import BanarProduct from '../components/BanarProduct'
import HorizontalCardProduct from '../components/HorizontalCardProduct'
import VerticalCardProduct from '../components/VerticalCardProduct'

const Home = () => {
  return (
    <div>
     
      <CategoryList/>
      <BanarProduct/>
      <HorizontalCardProduct category={"airpods"} heading={"Top's Airpods"}/>
       <HorizontalCardProduct category={"watches"} heading={"Papular's Watches"}/>

       <VerticalCardProduct category={"mobiles"} heading={" Mobiles"}/>
       <VerticalCardProduct category={"mouse"} heading={" Mouse"}/>
       <VerticalCardProduct category={"televisions"} heading={"Televisions"}/>
       <VerticalCardProduct category={"camera"} heading={"Camera & Photography"}/>
       <VerticalCardProduct category={"earphones"} heading={"Wired Earphones"}/>
      <VerticalCardProduct category={"speakers"} heading={" Speakers"}/>
      <VerticalCardProduct category={"refrigerator"} heading={" Refrigerator"}/>
      <VerticalCardProduct category={"trimmers"} heading={"Trimmers"}/>
      <VerticalCardProduct category={"processor"} heading={"Processor"}/>
      <VerticalCardProduct category={"printers"} heading={"Printers"}/>

    </div>
  )
}

export default Home
