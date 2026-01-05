import React from 'react'

const NewsLetterBox = () => {

    const onSubmitHandler = (event) => {
        event.preventDefault();
    }

  return (
    <div className='text-center'>
        <p className='font-medium text-2xl text-gray-800'>Subscribe now & get 20% off</p>
        <p className='mt-3 text-gray-400'>
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Numquam rem dicta molestias.
        </p>
        <form onSubmit={onSubmitHandler} className='w-full sm:w-1/2 flex items-center gap-3 mx-auto my-6 pl-3 shadow-lg'>
            <input className='w-full sm:flex-1
            outline-none' type="email" placeholder='Enter your email' required />
            <button type='submit' className='bg-black text-white text-xs px-10 py-3'>SUBSCRIBE</button>
        </form>
    </div>
  )
}

export default NewsLetterBox;
