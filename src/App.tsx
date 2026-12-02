import { useState } from 'react';
import { ImageLightbox } from './components/ImageLightbox';
import { PreziStage } from './components/prezi/PreziStage';
import { VideoTheaterModal } from './components/VideoTheaterModal';
import { DriveVideo, SlideImage } from './types/presentation';

interface LightboxState {
  images: SlideImage[];
  index: number;
  slideTitle: string;
}

export function App() {
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const [theaterVideo, setTheaterVideo] = useState<DriveVideo | null>(null);

  const handleInspectImages = (
    images: SlideImage[],
    index: number,
    slideTitle: string
  ) => {
    setLightbox({ images, index, slideTitle });
  };

  return (
    <main className="h-screen w-screen overflow-hidden bg-[#061713] text-white">
      <PreziStage
        pauseKeyboard={Boolean(lightbox || theaterVideo)}
        onInspectImages={handleInspectImages}
        onOpenVideoTheater={(video) => setTheaterVideo(video)}
      />

      {lightbox && (
        <ImageLightbox
          images={lightbox.images}
          currentIndex={lightbox.index}
          slideTitle={lightbox.slideTitle}
          onClose={() => setLightbox(null)}
          onChangeIndex={(index) => setLightbox((prev) => (prev ? { ...prev, index } : null))}
        />
      )}

      <VideoTheaterModal video={theaterVideo} onClose={() => setTheaterVideo(null)} />
    </main>
  );
}

export default App;
