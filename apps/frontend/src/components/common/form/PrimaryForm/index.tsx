'use client'

import React, { ReactNode } from 'react'


interface FormProps {
  submitHandler?: (e: React.FormEvent<HTMLFormElement>) => void;
  placeHolder?: string,
  input?: string;
  onChnage: (e: React.ChangeEvent<HTMLInputElement>) => void;
  buttonIcon: ReactNode;
}

const PrimaryForm: React.FC<FormProps> = ({ submitHandler, placeHolder, buttonIcon, input, onChnage }) => {
  return (
    <form onSubmit={submitHandler} className='w-full flex justify-center items-center gap-4 '>
      <input type="text" placeholder={placeHolder} className='p-4 py-2 text-2xl border border-black rounded-xl' value={input} onChange={onChnage} />

      <button className='p-4 bg-green-500 text-white hover:bg-green-900 rounded-lg cursor-pointer ' >
        {buttonIcon}
      </button>
    </form>
  )
}

export default PrimaryForm
