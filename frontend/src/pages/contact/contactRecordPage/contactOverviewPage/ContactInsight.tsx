import { IoIosSettings } from "react-icons/io";
import { Sparkles } from 'lucide-react';

function ContactInsight() {
  return (
    <div className='border shadow-xl rounded-2xl bg-white'>
        <div className='flex flex-row  items-center justify-between  h-full w-full  py-3 px-5'>
        <span className='font-bold'>Contact Insights</span>
        <div className='flex items-center ml-10 gap-2'>
              <span className="inline-flex items-center gap-1 rounded-md bg-linear-to-r from-pink-600 to-orange-500 px-2 py-0.5 text-xs font-semibold text-white">
            <Sparkles size={12} />
            AI
          </span>
            <button className='rounded-full border border-gray-300 p-1.5 text-gray-600 hover:bg-gray-50'>
<IoIosSettings/>
            </button>
        </div>
        </div>
        <div className='border border-red-500 m-3 rounded-xl'>
            <div className='p-4'>
                <span>generated on </span>
            </div>
        </div>
    </div>
  )
}

export default ContactInsight