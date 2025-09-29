import React, { useState, useEffect } from 'react';
import { updateUserProfile, isLoggedIn } from '../Registers/auth';

const ProfilePhotoUpload = ({ currentPhoto, onPhotoUpdate }) => {
  const [preview, setPreview] = useState(currentPhoto);
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    setPreview(currentPhoto);
  }, [currentPhoto]);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        alert('Please select an image file');
        return;
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert('File size should be less than 5MB');
        return;
      }

      setIsUploading(true);

      // Convert file to base64 for storage
      const reader = new FileReader();
      reader.onload = (e) => {
        const base64Photo = e.target.result;
        setPreview(base64Photo);
        
        // Always call onPhotoUpdate callback (for signup/MyAccount)
        if (onPhotoUpdate) {
          onPhotoUpdate(base64Photo);
        }
        
        // Only update user profile if user is logged in
        if (isLoggedIn()) {
          const success = updateUserProfile({ profilePhoto: base64Photo });
          if (success) {
            alert('Profile photo updated successfully!');
          } else {
            alert('Failed to update profile photo');
          }
        }
        
        setIsUploading(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const removePhoto = () => {
    setPreview(null);
    
    // Always call onPhotoUpdate callback
    if (onPhotoUpdate) {
      onPhotoUpdate(null);
    }
    
    // Only update user profile if user is logged in
    if (isLoggedIn()) {
      const success = updateUserProfile({ profilePhoto: null });
      if (success) {
        alert('Profile photo removed successfully!');
      }
    }
  };

  return (
    <div className="profile-photo-upload">
      <div className="flex flex-col items-center gap-4">
        {/* Current Photo Preview */}
        <div className="relative">
          {preview ? (
            <div className="relative">
              <img
                src={preview}
                alt="Profile Preview"
                className="w-24 h-24 rounded-full object-cover border-4 border-gray-300 shadow-lg"
              />
              <button
                onClick={removePhoto}
                className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm hover:bg-red-600 transition-colors"
                title="Remove photo"
              >
                ×
              </button>
            </div>
          ) : (
            <div className="w-24 h-24 rounded-full bg-gray-200 border-4 border-gray-300 flex items-center justify-center">
              <span className="text-gray-500 text-sm">No Photo</span>
            </div>
          )}
        </div>

        {/* Upload Button */}
        <div className="flex flex-col items-center gap-2">
          <label className="cursor-pointer bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors">
            {isUploading ? 'Uploading...' : 'Upload Photo'}
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
              disabled={isUploading}
            />
          </label>
          <p className="text-xs text-gray-500 text-center">
            Max size: 5MB<br />
            Supported: JPG, PNG, GIF
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProfilePhotoUpload;
