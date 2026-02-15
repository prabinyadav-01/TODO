"use client"
import React, { use, useRef, useState } from 'react'   
import { Card } from "@heroui/react";


const BgRemoveable = () => {

const fileInputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);

const closebtn = () => {
    setPreview(null);
}

const downloadImage = () => {
    if (!preview) return;
    const link = document.createElement("a");
    link.href = preview;
    link.download = "downloaded_image";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };
    
  return (
      <div className="flex gap-10 mt-40 mr-4 flex-col items-center justify-center">
          {/* Wrapper */}
         
     

        {/* Upload Card */}
                     
<div className="p">
      <button  className="mt-8 ml-10 bg-blue-500 text-white font-bold py-2 px-4 rounded" onClick={closebtn}> 
      Close
    </button>

          <button className="mt-10 ml-10 bg-green-500 text-white font-bold py-2 px-4 rounded" onClick={downloadImage}>Download</button>
</div>

        <div className="flex">
           {/* Image Preview (OUTSIDE CARD) */}
        {preview && (
          <img
            src={preview}
            alt="Preview"
            className="w-64 h-64 object-cover rounded-xl border shadow"
          />
        )}
          <Card className="max-w-sm p-6 flex flex-col items-center gap-4 ">
               
          Hidden File Input
          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            onChange={handleFileChange}
            className="hidden"
          />

          <button
            onClick={handleButtonClick}
            className="text-white font-bold text-2xl bg-gray-900 px-10 py-4 rounded-full hover:bg-gray-700 transition-colors"
          >
            Upload Image
          </button>

          <p className="text-blue-700 text-xl">or drop a file</p>
          <p className="text-gray-500 text-lg">paste image or URL</p>
          
        </Card>
        </div>
      </div>
  )
}

export default BgRemoveable