import './App.css'
import Product from './Product'

function App() {
  return (
    <>
    {/* passing props below from parent to child Product and receiving in it */}
      <Product name="Sawera" age= "26" />
      <Product name="Victor" />
    </>
  )
}

export default App
