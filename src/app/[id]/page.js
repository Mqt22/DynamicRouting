import React from 'react'
import { ProductData } from '@/Component/MockData'
import "../[id]/productDetail.css"

const page = async ({ params }) => {
    const product = await params;
    const id = product.id;

    console.log(product)

    const data = ProductData.find(
        (item) => item.id === Number(id)
    )
    return (
        <>
            <h1 className='product-h1'>Product: {data.pName}</h1>
            <p className='product-h2'>Price: {data.pPrice} Rs</p>
            <span className='product-des'>Description: {data.pDes}</span>
            <span>Rating: {data.pRating}</span>
        </>
    )
}

export default page