
import './App.css'
import './index.css'
import Destination from './component/Destination'
import Header from './component/Header'

import { destinations, persons } from './assets/data/data'

// import persons from './aasets/data/persons'

function App() {


  // method 1

  const destinationElement = destinations.map((dest,index) => {

    //better to use id instead of index
    //we can pass the {...dest} location={dest}
    return <Destination key={index} {...dest}  />
  })


  return (
    <>
      <div className="layout">
        <Header />
        {
          destinationElement
        }

        {/* method 2 */}
        {/* {
              destinations.map((location) => <Destination key={location.title} location={location} />)
            } */}

      </div>
    </>
  )
}

export default App
