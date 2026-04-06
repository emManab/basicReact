import { Card } from './components/body'
import Footer from "./components/footer"
import Nav from './components/nav'
import './App.css'
import bmw from './assets/bmw.jpg'
import lambo from './assets/Lambo.jpg'
import rangeRover from './assets/RangeRover.jpg'

function App() {


  return (
    <>
      <Nav />
      <div className="card-container">
        <Card image={bmw} name="BMW" price="$50,000" />
        <Card image={lambo} name="Lamborghini" price="$200,000" />
        <Card image={rangeRover} name="Range Rover" price="$100,000" />
      </div>
      <Footer/>
    </>
  )
}

export default App
