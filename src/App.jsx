import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {addTwoNumbers, Header} from './28/header.jsx' 
import  UserItemInfo from './28/user-item.jsx'
import { HtmlFor } from './29/html-for.jsx'
import { Click } from './29/click.jsx'  
import { Input } from './29/input.jsx' 
import { State } from './29/state.jsx'
function App() {
  console.log(addTwoNumbers(2, 3), 'rezultat adunare')
  
  return (
    <>
    <HtmlFor />
    <Click /> 
    <Input />
    <State /> 
    {/* <input id='' className ='' />
      <Header userName='John'  />
      <Header  userName='Jane'  />
      <Header  userName='Bob'  />
      <UserItemInfo userName='Alice' email='alice@example.com' />
      <UserItemInfo userName='Test' email='test@example.com' />  */}
    
    </>
  )
}

export default App
