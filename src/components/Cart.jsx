import React from 'react'

function Cart(props) {
  return (
    <>
        <button className={props.className}> {props.text} </button>
    </>
  )
}

export default Cart
