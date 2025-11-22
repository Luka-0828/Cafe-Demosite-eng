const galleryImages = [
  "https://images.unsplash.com/photo-1498654896293-37aacf113fd9?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=900&q=80",
  "https://images.pexels.com/photos/34862889/pexels-photo-34862889.jpeg",
  "https://images.pexels.com/photos/34858873/pexels-photo-34858873.jpeg",
  "https://images.pexels.com/photos/34848273/pexels-photo-34848273.jpeg",
];

export default function GalleryPage() {
  return (
    <section className="space-y-6">
      <h1 className="text-4xl fancy-title font-bold">Gallery</h1>

      <div className="grid gap-4 md:grid-cols-3">
        {galleryImages.map((src, i) => (
          <img
            key={i}
            src={src}
            alt="Café scene"
            className="rounded-2xl object-cover h-40 w-full"
          />
        ))}
      </div>
    </section>
  );
}