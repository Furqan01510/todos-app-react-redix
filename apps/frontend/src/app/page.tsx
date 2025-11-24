'use client'
import React, { useState } from 'react'

import PrimaryForm from '@/components/common/form/PrimaryForm'
import PrimaryCard from '@/components/common/card/PrimaryCard'
import { PlusCircle, Trash2 } from 'lucide-react'
import PrimaryList from '@/components/list/PrimaryList'
import PrimaryListItem from '@/components/common/listItem/PrimaryListItem'
const Page = () => {

  const [inpput, setInput] = useState('');


  const todoHandler = () => {

  }

  return (
    <div className='w-full h-dvh flex justify-center items-center'>
      <PrimaryCard >
        <PrimaryForm placeHolder='Enter Todo Task'
          buttonIcon={
            <button className='p-4 bg-green-500 text-white hover:bg-green-900 rounded-lg cursor-pointer  '>
              <PlusCircle />
            </button>} />

        <PrimaryList>
          <PrimaryListItem>
            <h1 className='text-2xl capitalize'>
              work
            </h1>
            <button className='p-4 bg-red-500 text-white hover:bg-red-900 rounded-lg  cursor-pointer'>
              <Trash2 />
            </button>
          </PrimaryListItem>
        </PrimaryList>
      </PrimaryCard>
    </div>
  )
}

export default Page
