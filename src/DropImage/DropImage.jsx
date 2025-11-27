import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUpload } from '@fortawesome/free-solid-svg-icons';

const DropImage = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const onDrop = useCallback((acceptedFiles) => {
    const imageFile = acceptedFiles[0];
    if (imageFile) {
      const previewUrl = URL.createObjectURL(imageFile);
      setSelectedImage(previewUrl);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: 'image/*',
    multiple: false,
  });

  return (
    <div style={styles.container}>
      <div {...getRootProps()} style={styles.dropzone}>
        <input {...getInputProps()} />
        <FontAwesomeIcon icon={faUpload} size="2x" style={styles.icon} />
        <p>
          {selectedImage
            ? 'Image uploaded! You can upload another.'
            : isDragActive
            ? 'Drop the image here...'
            : 'Drag & drop an image here, or click to select one'}
        </p>
      </div>
      <div style={styles.imageBox}>
        {selectedImage ? (
          <img src={selectedImage} alt="Uploaded" style={styles.uploadedImage} />
        ) : (
          <p style={styles.dimensions}>300 x 300</p>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'space-between',
    gap: '20px',
  },
  dropzone: {
    width: '100%',
    height: '150px',
    border: '2px dashed #cccccc',
    borderRadius: '8px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    padding: '10px',
    textAlign: 'center',
  },
  icon: {
    marginBottom: '10px',
    color: '#4c956c',
  },
  imageBox: {
    width: '300px',
    height: '150px',
    border: '2px solid #cccccc',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    position: 'relative',
  },
  dimensions: {
    fontSize: '24px',
    color: '#888888',
  },
  uploadedImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    borderRadius: '8px',
  }, 
};

export default DropImage;
