import { useEffect, useRef, useState } from 'react';

const previewClassName = 'aspect-video w-full rounded-lg border border-line bg-desktop object-contain md:max-h-[clamp(8rem,calc(100dvh_-_16rem),34rem)]';

export function ProjectMedia({ project, isVisible }) {
  const { demo, galleryLabel = 'Screenshots', images } = project;
  const [selectedImageIndex, setSelectedImageIndex] = useState(demo ? null : 0);
  const [demoFailed, setDemoFailed] = useState(false);
  const videoRef = useRef(null);
  const isShowingDemo = demo && selectedImageIndex === null && !demoFailed;
  const activeImage = images[selectedImageIndex ?? 0];

  useEffect(() => {
    if (!isVisible) videoRef.current?.pause();
  }, [isVisible]);

  return (
    <div className="mt-3 grid items-start gap-3 min-[700px]:grid-cols-[minmax(0,1fr)_8rem] xl:grid-cols-[minmax(0,1fr)_12rem]">
      <div className="min-w-0">
        {isShowingDemo ? (
          <video
            ref={videoRef}
            aria-label={demo.label}
            className={previewClassName}
            src={demo.src}
            poster={demo.poster}
            controls
            playsInline
            loop={demo.loop}
            muted={demo.loop}
            preload="none"
            onError={() => setDemoFailed(true)}
          />
        ) : activeImage && (
          <figure>
            <img
              className={previewClassName}
              src={activeImage.src}
              alt={activeImage.alt}
            />
            <figcaption className="mt-1.5 text-xs text-muted">{activeImage.label}</figcaption>
          </figure>
        )}
        {demoFailed && <p role="status" className="mt-1.5 text-xs text-muted">This demo could not be played.</p>}
      </div>

      <div className="min-w-0">
        {demo && !demoFailed && (
          <button
            type="button"
            aria-pressed={isShowingDemo}
            className="mb-2 w-full rounded-lg border border-line px-2 py-1.5 text-left text-xs font-semibold text-accent hover:bg-panel aria-pressed:bg-accent/10"
            onClick={() => setSelectedImageIndex(null)}
          >
            {demo.loop ? 'Demo loop' : 'Video demo'}
          </button>
        )}
        {images.length > 0 && (
          <>
            <h3 className="mb-1.5 text-xs font-semibold sm:text-sm">{galleryLabel}</h3>
            <div className="grid grid-cols-2 gap-1.5 min-[700px]:grid-cols-1">
              {images.map((image, index) => (
                <button
                  key={image.src}
                  type="button"
                  aria-pressed={!isShowingDemo && image === activeImage}
                  className="min-w-0 overflow-hidden rounded-lg border border-line bg-desktop text-left hover:border-accent aria-pressed:border-accent"
                  onClick={() => setSelectedImageIndex(index)}
                >
                  <img className="h-12 w-full object-contain md:max-xl:h-10 xl:h-20" src={image.src} alt="" loading="lazy" />
                  <span className="block border-t border-line px-1.5 py-1 text-xs">{image.label}</span>
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
