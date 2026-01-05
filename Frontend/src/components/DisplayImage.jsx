import React from 'react';
import { IoMdCloseCircle } from 'react-icons/io';

const DisplayImage = ({ imgUrl, onClose }) => {
  return (
    <div className='fixed bottom-0 top-0 right-0 left-0 flex justify-center items-center'>
      <div className='bg-white shadow-lg rounded max-w-5xl mx-auto p-4'>
        <div
          onClick={onClose}
          className='w-fit ml-auto text-2xl hover:text-yellow-600 cursor-pointer'
        >
          <IoMdCloseCircle />
        </div>

        <div className='flex justify-center p-4 max-w-[70vh] max-h-[80vh]'>
          <img src={imgUrl} alt="" className='w-full h-full object-contain' />
        </div>
      </div>
    </div>
  );
};

export default DisplayImage;
