import { useEffect, useState } from 'react';
import { ArrowUpRight, Scissors, X } from 'lucide-react';
import { GALLERY_PHOTOS, SECTIONS_CONTENT, type GalleryPhoto } from '../data/barbershopConfig';

interface GallerySectionProps {
  onSelectFromGallery: (serviceId?: string, addonId?: string) => void;
}

export function GallerySection({ onSelectFromGallery }: GallerySectionProps) {
  const [activePhoto, setActivePhoto] = useState<GalleryPhoto | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!activePhoto) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActivePhoto(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePhoto]);

  const handleBookFromLightbox = (photo: GalleryPhoto) => {
    setActivePhoto(null);
    onSelectFromGallery(photo.targetServiceId, photo.targetAddonId);
  };

  return (
    <section id="galeria" className="scroll-mt-20 py-20 sm:py-28 bg-[#0A0A0C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-white/10">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#93C5FD] mb-2">
              {SECTIONS_CONTENT.galleryKicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.12] tracking-tight text-[#F8FAFC] [text-wrap:balance]">
              {SECTIONS_CONTENT.galleryHeading}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#F8FAFC]/70 max-w-md">
            {SECTIONS_CONTENT.gallerySubtitle}
          </p>
        </div>

        {/* Grid balanceado de 3 colunas no desktop para as fotos da galeria */}
        {GALLERY_PHOTOS.length === 0 ? (
          <div className="mt-10 rounded-xl border border-white/10 bg-[#141418] p-10 text-center text-sm text-[#F8FAFC]/65">
            Nenhuma foto cadastrada na galeria no momento.
          </div>
        ) : (
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_PHOTOS.map((photo) => {
            const isFailed = failedImages[photo.id];

            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => setActivePhoto(photo)}
                aria-label={`Ampliar trabalho: ${photo.title}`}
                className="group relative block w-full aspect-[4/5] rounded-xl overflow-hidden border border-white/10 bg-[#141418] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
              >
                {!isFailed ? (
                  <img
                    src={photo.imageUrl}
                    alt={photo.alt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({
                        ...prev,
                        [photo.id]: true,
                      }))
                    }
                    className={`w-full h-full object-cover ${
                      photo.imagePositionClass ?? 'object-[50%_20%]'
                    } transition-transform duration-300 ease-out group-hover:scale-105`}
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#141418] to-[#0A0A0C] p-6">
                    <Scissors className="w-10 h-10 text-[#2563EB]/60 mb-3" aria-hidden="true" />
                    <span className="font-display text-lg text-[#F8FAFC]">{photo.title}</span>
                  </div>
                )}

                {/* Scrim e legenda no hover e no estado padrão */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0C]/90 via-[#0A0A0C]/15 to-transparent transition-opacity duration-200" />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-4">
                  <div>
                    <span className="block text-xs font-medium text-[#93C5FD] mb-1">
                      {photo.category}
                    </span>
                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#F8FAFC] tracking-wide">
                      {photo.title}
                    </h3>
                  </div>
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#0A0A0C]/80 border border-white/15 text-[#F8FAFC] group-hover:bg-[#DC2626] group-hover:border-[#DC2626] transition-colors duration-150 shrink-0">
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
        )}
      </div>

      {/* Lightbox acessível para visualização detalhada */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0A0A0C]/90 backdrop-blur-sm"
          onClick={() => setActivePhoto(null)}
        >
          <div
            className="relative w-full max-w-3xl rounded-xl overflow-hidden bg-[#141418] border border-white/15 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-white/10">
              <div>
                <p className="text-xs font-medium text-[#93C5FD]">{activePhoto.category}</p>
                <h3
                  id="lightbox-title"
                  className="font-display text-xl sm:text-2xl font-semibold text-[#F8FAFC]"
                >
                  {activePhoto.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActivePhoto(null)}
                aria-label="Fechar visualização ampliada"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/15 bg-[#0A0A0C] text-[#F8FAFC] hover:border-[#2563EB] transition-colors duration-150 cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="aspect-[4/3] w-full bg-[#0A0A0C]">
              <img
                src={activePhoto.imageUrl}
                alt={activePhoto.alt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain bg-[#0A0A0C]"
              />
            </div>

            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-sm text-[#F8FAFC]/80 leading-relaxed max-w-xl">
                {activePhoto.description}
              </p>
              <button
                type="button"
                onClick={() => handleBookFromLightbox(activePhoto)}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] text-[#F8FAFC] text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Agendar este Estilo</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
