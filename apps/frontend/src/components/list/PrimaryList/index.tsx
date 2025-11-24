'use client'

import React, { ReactNode } from 'react'

interface PrimaryListProps {
  children: ReactNode;
}

const PrimaryList: React.FC<PrimaryListProps> = ({ children }) => {
  return (
    <div className='w-full h-full flex flex-col justify-center items-center gap-2'>
      {children}
    </div>
  )
}

export default PrimaryList
