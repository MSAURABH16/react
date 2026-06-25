import React from 'react'
import './App.css'
import Card from './components/Card'
function App() {

  const jon = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKLgvoZCXSEh-VIFpRywU5u8npHd6ejvFCsArrG9ODHeG_rsagQzk-JjOXLZ22XhQsBO4f4pobiZCxIeEdhyGCkmS3p0-EJn0vswI2vqs&s"
  const dany = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzAIPGGAB_1St6lKPTUc-sl4i56lbPJ7vem-gw63XzByfDRwa9tJe62eqd4cw4K-cPGjg1XN978JCHvsqIsbxvQvdKxcb1TiMIHgne2Lw&s"
  return (
      <>
    <h1 className="text-4xl font-bold text-blue-500">
      Tailwind Working
    </h1>

    <Card username="Jon Snow" btnText="The North Remembers" img={jon}/>
    <Card username="Daenerys Targaryen" btnText="Fire and Blood" img={dany}/>
    </>
  )
}

export default App