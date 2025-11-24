import React from 'react'
import './products.css'
import { useDispatch } from 'react-redux'
import { addCart } from '../../redux/FlowerSlice'

function Products({data}) {
  const dis = useDispatch()


  return (
    <div className='product' >
    <div className="product-card" onClick={() => { dis( addCart( data ) ) }}>
        <div className='pro-img' >
        <img src={data.imageUrl} alt="" />
      </div>
      <div className='pro-btn'>add to card</div>
      <div className='pro-title'>
        <h6>{data.title}</h6>
      </div>
      <div className='pro-text'>
        <h4>{data.price}</h4>
      </div>
    </div>
    </div>
  )
}

export default Products




