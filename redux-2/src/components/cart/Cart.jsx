
import { useSelector } from 'react-redux'
import './cart.css'
import { useState } from 'react'

function Cart() {
    const {cartItem} = useSelector((state)=>state.flower)

    

   

  return (
    <div className='card conteiner'>
      <div className='basket'>   
       {
        cartItem.map((el)=>{
          return(
           <div className='card-product'>
            <div className='card-block'>
                <img className='cardImg' src={el.imageUrl} alt="" />
                <p>{el.title}</p>
            </div>
            <p>{el.price}</p>
            <input type="number" placeholder='0'/>
            <button className='card-btn'>clear</button>
        </div>
          )
        })
       }
      </div>
    </div>
  )
}

export default Cart





