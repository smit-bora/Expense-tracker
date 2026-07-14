import React from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button';

function Header() {
  return (
    <div className='p-5 flex justify-between items-center shadow-md'>
        <Image src={"./logo.svg"}
        loading="eager" 
        alt='Logo' 
        width="160"
        height="100" />
        <Button>wHAT Up</Button>
    </div>
  )
} 

export default Header