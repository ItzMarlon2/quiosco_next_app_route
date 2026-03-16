import Link from 'next/link'
import React from 'react'

type ProductPaginatorProps ={
    page: number
    totalPages: number
}

const ProductPaginator = ({page, totalPages}: ProductPaginatorProps) => {
    const pages = Array.from({length: totalPages}, (_, i) => i+1)
  return (
    <nav className='flex justify-center py-10'>
        {page > 1 && (
            <Link href={`/admin/products?page=${page - 1}`} className='bg-white px-4 py-2 text-sm text-gray-900 ring-1 ring-inset ring-gray-300 focus:z-20 focus:outline-offset-0'>
            &laquo;
            </Link>
        )}

        {pages.map(currentPage =>(
            <Link href={`/admin/products?page=${currentPage}`} key={currentPage} className={` ${page === currentPage ? "font-bold bg-amber-400 text-white" : "bg-white text-gray-900"} px-4 py-2 text-sm ring-1 ring-inset ring-gray-300 focus:z-20 focus:outline-offset-0`}>
            {currentPage}
            </Link>
        ))}
        
        {page < totalPages && (
            <Link href={`/admin/products?page=${page + 1}`} className='bg-white px-4 py-2 text-sm text-gray-900 ring-1 ring-inset ring-gray-300 focus:z-20 focus:outline-offset-0'>
            &raquo;
            </Link>
        )}
        

    </nav>
  )
}

export default ProductPaginator
