
"use client"

import { useState, useRef } from 'react';
import { Cropper, ReactCropperElement } from 'react-cropper';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { Upload, X } from 'lucide-react';

interface ImageUploaderProps {
  onUpload: (url: string) => void;
  initialImage?: string;
}

export default function ImageUploader({ onUpload, initialImage }: ImageUploaderProps) {
  const [image, setImage] = useState<string | undefined>(initialImage);
  const [croppedImage, setCroppedImage] = useState<string | null>(null);
  const cropperRef = useRef<ReactCropperElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const onCrop = () => {
    const cropper = cropperRef.current?.cropper;
    if (cropper) {
      setCroppedImage(cropper.getCroppedCanvas().toDataURL());
    }
  };

  const handleUpload = async () => {
    if (croppedImage) {
      const blob = await (await fetch(croppedImage)).blob();
      const formData = new FormData();
      formData.append('file', blob, 'cropped-image.png');

      try {
        const res = await fetch('/api/upload', {
          method: 'POST',
          body: formData,
        });

        const data = await res.json();

        if (data.success) {
          onUpload(data.url);
          toast.success('Image uploaded successfully!');
          setImage(undefined);
          setCroppedImage(null);
        } else {
          toast.error(data.error || 'Failed to upload image');
        }
      } catch (error: any) {
        toast.error(error.message || 'Failed to upload image');
      }
    }
  };

  return (
    <div>
      <input type="file" onChange={handleFileChange} accept="image/*" className="mb-4" />
      {image && !croppedImage && (
        <div>
          <Cropper
            ref={cropperRef}
            src={image}
            style={{ height: 400, width: '100%' }}
            aspectRatio={16 / 9}
            guides={false}
            crop={onCrop}
          />
          <Button onClick={() => setCroppedImage(cropperRef.current?.cropper.getCroppedCanvas().toDataURL() || null)} className="mt-4">
            Crop Image
          </Button>
        </div>
      )}
      {croppedImage && (
        <div className="mt-4">
          <img src={croppedImage} alt="Cropped Preview" className="w-full h-auto" />
          <div className="flex gap-4 mt-4">
            <Button onClick={handleUpload} className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Upload className="w-4 h-4 mr-2" />
              Upload
            </Button>
            <Button onClick={() => setCroppedImage(null)} variant="outline">
              <X className="w-4 h-4 mr-2" />
              Cancel
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}