import { isImageUrl } from "../../utils/IsImageURL";

export const ProductImage = ({ imageURL, name }: { imageURL: string; name: string }) => (
  <div className="bg-white rounded-2xl shadow-lg p-6">
    <h3 className="text-lg font-bold text-neutral-900 mb-4">Imagen</h3>
    <div className="relative aspect-square bg-linear-to-br from-neutral-100 to-neutral-50 rounded-xl overflow-hidden">
      {isImageUrl(imageURL) ? (
        <img
          src={imageURL}
          alt={name}
          className="w-full h-full object-cover"
          onError={(e) => {
            const target = e.target as HTMLImageElement
            target.style.display = 'none'
            const fallback = target.nextElementSibling as HTMLElement
            if (fallback) fallback.style.display = 'flex'
          }}
        />
      ) : null}
      <div 
        className={`w-full h-full flex items-center justify-center text-8xl ${isImageUrl(imageURL) ? 'hidden' : ''}`}
      >
        {imageURL || '📦'}
      </div>
    </div>
  </div>
)