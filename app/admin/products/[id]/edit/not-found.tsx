import Heading from '@/components/ui/Heading'
import Link from 'next/link'
import React from 'react'

const NotFound = () => {
  return (
    <div>
      <Heading>
        Producto No Encontrado
      </Heading>
      <Link href={'/admin/products'} className='bg-amber-400 text-black px-10 py-3 text-xl text-center font-bold cursor-pointer w-full lg:w-auto'>
       
      </Link>
    </div>
  )
}

export default NotFound
