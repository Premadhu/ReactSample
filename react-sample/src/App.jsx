import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import BillingForm from './BillingForm'
// import OrderForm from './orderForm'

function App() {
  return (
    <>
      {/* <OrderForm/> */}
      <BillingForm type="Billing"/>
      <BillingForm type="Shipping"/>
    </>
  )
}

export default App
