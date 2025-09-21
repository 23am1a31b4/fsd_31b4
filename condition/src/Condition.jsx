import React, { useState } from 'react'

function Condition() {

    const [coin,setCoin]=useState(false)

    let message
    coin?message="head":message="tails"

    function flipfun(){
        setCoin(!coin)
    }
  return (
    <div>
      <h1>{message}</h1>
    <button onClick={flipfun}>Toss</button>
    </div>
  )
}

export default Condition
