import { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { ZoomIn } from "lucide-react";

const images = [
  "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&q=80",
  "https://images.unsplash.com/photo-1494500764479-0c8f2919a3d8?w=600&q=80",
  "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600&q=80",
  "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80",
  "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=600&q=80",
  "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=600&q=80",
  "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=600&q=80",
  "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=600&q=80",
];

export const GallerySection = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <>
      <section id="gallery" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Travel Gallery</h2>
            <p className="text-muted-foreground text-lg">Capture the beauty of your journey</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {images.map((image, index) => (
              <div
                key={index}
                className="relative aspect-square overflow-hidden rounded-lg cursor-pointer group"
                onClick={() => setSelectedImage(image)}
              >
                <img
                  src={image}
                  alt={`Gallery ${index + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <ZoomIn className="h-8 w-8 text-white" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-4xl">
          {selectedImage && (
            <img src={selectedImage} alt="Gallery view" className="w-full h-auto" />
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};
