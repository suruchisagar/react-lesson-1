import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Counter from './components/Counter'
import ListOfStudents from './components/ListOfStudents'

function App() {

  let [isVisible, setIsVisible]=useState(false);

  function show(){
    setIsVisible(!isVisible)
  }

  return (
    <div>
      {/* <Counter title={"Counter 1"} start={0} isVisible={true}/>
      <Counter title={"Counter 2"} start={2} isVisible={true}/>
      <Counter title={"Counter 3"} start={3} isVisible={isVisible}/>
      <button onClick={()=>show()}>click me</button> */}
      <ListOfStudents/>
    </div>
  )
}

export default App
