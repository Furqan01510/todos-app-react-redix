import React, { ReactNode } from 'react'


interface FormProps {
  submitHandler?: (e: React.FormEvent<HTMLFormElement>) => void;
  placeHolder?: string,

  buttonIcon: ReactNode;
}

const PrimaryForm: React.FC<FormProps> = ({ submitHandler, placeHolder, buttonIcon }) => {
  return (
    <form onSubmit={submitHandler} className='w-full flex justify-center items-center gap-3 '>
      <input type="text" placeholder={placeHolder} className='p-4 py-4 text-2xl border border-black rounded-xl' />
      {buttonIcon}
    </form>
  )
}

export default PrimaryForm
