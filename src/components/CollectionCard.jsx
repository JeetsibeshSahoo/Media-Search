import React from 'react'
import { useDispatch } from 'react-redux'
import { removeCollection, removedToast } from '../redux/features/collectionSlice';

const CollectionCard = ({item}) => {

    const dispatch = useDispatch();

    const removeFromCollection = (item) => {
        dispatch(removeCollection(item.id));
        dispatch(removedToast());
    }

  return (
    <div className='w-[18vw] relative h-80 bg-white rounded-xl overflow-hidden'>
        <a target='_blank' href={item.url} className='h-full'>
            {item.type == "photo" ? <img className='h-full w-full object-cover object-center' src={item.src} alt="" /> : "" }
            {item.type == "video" ? <video className='h-full w-full object-cover object-center' autoPlay loop muted src={item.src}></video> : "" }
            {item.type == "gif" ? <img className='h-full w-full object-cover object-center' src={item.src} alt="" /> : "" }
        </a>
        <div id='bottom' className='flex justify-between item-center text-white absolute bottom-0 w-full px-4 py-6 gap-3'>
            <h2 className='text-lg font-semibold capitalize h-14 overflow-hidden'>{item.title}</h2>
            <button 
            onClick={() => {
              removeFromCollection(item)
            }}
            className='bg-indigo-600 text-white rounded px-3 py-1 font-medium cursor-pointer active:scale-95'
            >
              Remove
            </button>
        </div>
    </div>
  )
}

export default CollectionCard