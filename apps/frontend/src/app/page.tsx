'use client'
import React, { useState } from 'react'

import { useAppDispatch, useAppSelector } from '@/hook/hooks'

import PrimaryForm from '@/components/common/form/PrimaryForm'
import PrimaryCard from '@/components/common/card/PrimaryCard'
import { PlusCircle, Trash2 } from 'lucide-react'
import PrimaryList from '@/components/list/PrimaryList'
import PrimaryListItem from '@/components/common/listItem/PrimaryListItem'

// reducers
import { addTodo, removeTodo } from "@/features/todos/todoSlice"

const Page = () => {
  const [input, setInput] = useState('');

  const todos = useAppSelector(state => state.todos.todos)
  const dispatch = useAppDispatch()


  const addTodoHandler = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    dispatch(addTodo(input))
    setInput('')
  }

  return (
    <div className='w-full h-dvh flex justify-center items-center bg-[#2A7B9B] bg-[linear-gradient(90deg,rgba(42,123,155,1)_0%,rgba(87,199,133,1)_50%,rgba(237,221,83,1)_100%)]'>
      <PrimaryCard >
        <PrimaryForm
          submitHandler={addTodoHandler}
          placeHolder='Enter Todo Task'
          input={input}
          onChnage={(e) => setInput(e.target.value)}
          buttonIcon={<PlusCircle />} />

        <PrimaryList>
          {todos.map((todo) => (
            <PrimaryListItem key={todo.id}>
              <h1 className='w-full bg-green-500 text-white p-2 text-2xl font-semibold capitalize border border-gray-400 rounded-xl'>
                {todo.text}
              </h1>
              <button
                className='p-4 bg-red-500 text-white hover:bg-red-900 rounded-md cursor-pointer'
                onClick={() => dispatch(removeTodo(todo.id))}
              >
                <Trash2 />
              </button>
            </PrimaryListItem>
          ))}

        </PrimaryList>
      </PrimaryCard>
    </div>
  )
}

export default Page
