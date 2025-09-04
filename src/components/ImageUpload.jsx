import React, { useState, useRef } from 'react';
import { Upload, Image as ImageIcon, X } from 'lucide-react';

const ImageUpload = ({ onImageUpload, variant = 'default' }) => {
  const [dragActive, setDragActive] = useState(false);
  const [preview, setPreview] = useState(null);
  const fileInputRef = useRef(null);
  
  const withPreview = variant === 'withPreview';

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file) => {
    if (file.type.startsWith('image/')) {
      if (withPreview) {
        const reader = new FileReader();
        reader.onload = (e) => setPreview(e.target.result);
        reader.readAsDataURL(file);
      }
      onImageUpload(file);
    }
  };

  const removePreview = () => {
    setPreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="w-full">
      {preview && withPreview ? (
        <div className="relative">
          <div className="relative rounded-lg overflow-hidden bg-gray-100">
            <img
              src={preview}
              alt="Preview"
              className="w-full h-48 sm:h-64 object-cover"
            />
            <button
              onClick={removePreview}
              className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white rounded-full p-1 transition-colors duration-200"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="text-center text-muted text-xs sm:text-sm mt-2">
            Click the X to upload a different image
          </p>
        </div>
      ) : (
        <div
          className={`relative border-2 border-dashed rounded-lg p-6 sm:p-8 lg:p-12 text-center transition-all duration-200 cursor-pointer ${
            dragActive
              ? 'border-primary bg-primary/10'
              : 'border-muted hover:border-primary hover:bg-primary/5'
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleChange}
            className="hidden"
          />
          
          <div className="flex flex-col items-center">
            <div className={`p-3 sm:p-4 rounded-full mb-4 transition-colors duration-200 ${
              dragActive ? 'bg-primary text-surface' : 'bg-gray-100 text-muted'
            }`}>
              {dragActive ? (
                <Upload className="w-6 h-6 sm:w-8 sm:h-8" />
              ) : (
                <ImageIcon className="w-6 h-6 sm:w-8 sm:h-8" />
              )}
            </div>
            
            <h3 className="text-lg sm:text-xl font-semibold text-text mb-2">
              {dragActive ? 'Drop your image here' : 'Upload Product Image'}
            </h3>
            
            <p className="text-muted text-sm sm:text-base mb-4">
              Drag and drop or click to select an image file
            </p>
            
            <div className="text-xs sm:text-sm text-muted">
              Supports: JPG, PNG, GIF (Max 10MB)
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ImageUpload;