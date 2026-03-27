import React from 'react'
import Image from 'next/image'
import { ProductData } from '@/Component/MockData'
import Link from 'next/link'

const page = () => {
  return (
    <>
      <div className="container">
        {ProductData.map(item => (
          <div className='product-container' key={item.id}>
            <div className='image-container'>
              <Image
                src={item.pImage}
                alt={item.pName}
                fill
                style={{
                  aspectRatio: 1 / 1,
                  borderTopLeftRadius: "8px",
                  borderTopRightRadius: "8px"
                }}
              />
            </div>
            <h1>{item.pName}</h1>
            <p> Price: {item.pPrice} Rs</p>
            <Link href={`/${item.id}`} className='product-btn'>{item.pBtn}</Link>
          </div>
        ))}
      </div>
    </>
  )
}

export default page