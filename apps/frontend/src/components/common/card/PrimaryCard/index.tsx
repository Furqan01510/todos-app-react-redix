'use client '
import React, { ReactNode } from 'react'

interface PrimaryCardProps {
  children: ReactNode;
}

const PrimaryCard: React.FC<PrimaryCardProps> = ({ children }) => {
  return (
    <div className='w-fit h-auto p-6 border border-gray-40 bg-white rounded-xl  flex flex-col gap-3'>
      {children}
    </div>
  )
}

export default PrimaryCard
