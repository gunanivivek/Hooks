import { useState } from 'react'

import './App.css'
import ThemeSwitch from './components/ThemeSwitch'
import CardDisplay from './components/CardDisplay'
import { LanguageProvider } from './components/ContextForLang/LanguageContext'
import MultiLanguage from './components/MultiLanguage'
import Counter from './components/Counter'
import AutoFocusInput from './components/AutoFocusInput'
import SumOfSquares from './components/SumOfSquares'
import CartProvider from './components/ContextForCart/CartProvider'
import ProductList from './components/ContextForCart/ProductList'
import Cart from './components/Cart'


function App() {
  

  return (
    <>
      <ThemeSwitch />
      <CardDisplay />
      <LanguageProvider>
        <MultiLanguage />
    </LanguageProvider>
    <Counter />
    <AutoFocusInput/>
    <SumOfSquares/>
    <CartProvider>
      <div className="max-w-xl mx-auto mt-10 bg-white dark:bg-gray-900 p-6 rounded shadow">
        <ProductList />
        <Cart />
      </div>
    </CartProvider>
    </>
  )
}

export default App
