 

import Image from 'next/image';
 

 

export default function Loading() {
  return (
  
    <div className="flex items-center justify-center min-h-screen bg-gray-100">

      <div className="text-center">
      
        <Image
          src="/images/loading_img.png"
          alt="Loading..."
          width={100}  
          height={100} 
          className=" " 
        />
        <p className="mt-4 text-lg text-gray-700">Loading Content...</p>
      </div>
    </div>
  );
}