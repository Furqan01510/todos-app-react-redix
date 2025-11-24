'use client'
import React, { ReactNode } from 'react'

interface PrimaryListItemProps {
  children: ReactNode;
}

const PrimaryListItem: React.FC<PrimaryListItemProps> = ({ children }) => {
  return (
    <div className='w-full flex justify-between items-center gap-4 '>
      {children}
    </div>
  )
}

export default PrimaryListItem
