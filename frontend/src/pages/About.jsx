import React from 'react'
import Title from '../components/Title.jsx';
import { assets } from '../assets/assets.js';
import NewsLetterBox from '../components/NewsLetterBox.jsx';

const About = () => {

  return (
    <div>
      <div className='text-2xl text-center pt-8 border-t'>
        <Title text1={"ABOUT"} text2={"US"} />
      </div>
      <div className='my-10 flex flex-col md:flex-row gap-16'>
        <img src={assets.about_img} className='w-full md:max-w-[450px]' alt="" />
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
          <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Debitis, minima a dolorem corrupti perferendis optio eveniet aperiam blanditiis labore dignissimos in voluptatum obcaecati similique voluptas mollitia excepturi, repellendus praesentium vitae magni ipsum eos odit eaque impedit commodi. Ducimus, vero?</p>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum earum consequatur ipsum cupiditate sapiente libero cumque! Quas magnam asperiores consequuntur a illum ipsa, perferendis nostrum qui porro alias dolorum quos harum incidunt?</p>
          <b className='text-gray-800'>Our Mission</b>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Possimus maxime deleniti soluta culpa, aliquam corrupti necessitatibus ab! Quisquam qui deserunt totam autem dolorem quo eaque maiores. Molestias, labore.</p>
        </div>
      </div>

      <div className='text-xl py-4'>
        <Title text1={"WHY"} text2={"CHOOSE US"} />
      </div>

      <div className='flex flex-col md:flex-row text-sm mb-20'>
        <div className='border border-gray-100 shadow-xl px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Quality Assurance:</b>
          <p className='text-gray-600'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis totam aliquid minima harum fugit nulla autem, modi ducimus!</p>
        </div>
        <div className='border border-gray-100 shadow-xl px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Convenience:</b>
          <p className='text-gray-600'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Inventore placeat nemo est ipsum quo architecto autem at sed ratione repudiandae.</p>
        </div>
        <div className='border border-gray-100 shadow-xl px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Exceptional Customer Service:</b>
          <p className='text-gray-600'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Suscipit quod quo tenetur. Voluptatum, deserunt quidem facilis aperiam dicta accusantium voluptatibus neque voluptate obcaecati sunt reprehenderit voluptas, earum, blanditiis necessitatibus animi.</p>
        </div>
      </div>
      <NewsLetterBox />
    </div>
  )
}

export default About
