import React, { useCallback } from "react"
import { Upload, X, Image as ImageIcon, CheckCircle2 } from "lucide-react"
import { useDropzone } from "react-dropzone"
import type { UseFormSetValue, FieldErrors } from "react-hook-form"
import { useImageProduct } from "../hooks/useImageProduct"
import type { NewProductType } from "../schemas/NewProductSchema"
import { emojis } from "../utils/Products"

interface Props {
  setValue: UseFormSetValue<NewProductType>
  errors: FieldErrors<NewProductType>
  initialImage?: string | File
}

export const ImageSection: React.FC<Props> = ({ setValue, errors, initialImage }) => {
  const {
    handleEmojiClick,
    handleRemoveImage,
    handleRemoveEmoji,
    handleFileSelect,
    selectedImage,
    selectedEmoji,
  } = useImageProduct({ setValue, initialImage })

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      const file = acceptedFiles[0]
      if (file) {
        handleFileSelect(file)
      }
    },
    [handleFileSelect]
  )

  const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
    onDrop,
    accept: { "image/*": [".jpeg", ".jpg", ".png", ".gif", ".webp"] },
    maxFiles: 1,
    maxSize: 5242880, // 5MB
  })

  return (
    <div className="lg:col-span-1">
      <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-6">
        <h3 className="text-lg font-bold text-neutral-900 mb-4">Imagen del Producto</h3>

        {/* Preview de imagen / emoji / dropzone */}
        {selectedImage ? (
          <div className="relative aspect-square bg-linear-to-br from-neutral-100 to-neutral-50 rounded-xl mb-4 overflow-hidden group">
            <img src={selectedImage} alt="Preview" className="w-full h-full object-cover" />
            <button type="button" onClick={handleRemoveImage} className="cursor-pointer absolute top-3 right-3 w-9 h-9 bg-error hover:bg-error/90 text-white rounded-full flex items-center justify-center shadow-lg transition-all opacity-0 group-hover:opacity-100">
              <X className="w-5 h-5" />
            </button>
            <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-black/60 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-all">
              <p className="text-white text-sm font-medium truncate">
                {initialImage && typeof initialImage === 'string' && initialImage.startsWith('http') 
                  ? 'Imagen actual - Haz clic para cambiar' 
                  : 'Imagen cargada'}
              </p>
            </div>
          </div>
        ) : selectedEmoji ? (
          <div className="relative aspect-square bg-linear-to-br from-primary-50 to-primary-100 rounded-xl mb-4 overflow-hidden group">
            <div className="w-full h-full flex items-center justify-center text-8xl">{selectedEmoji}</div>
            <button type="button" onClick={handleRemoveEmoji} className="cursor-pointer absolute top-3 right-3 w-9 h-9 bg-error hover:bg-error/90 text-white rounded-full flex items-center justify-center shadow-lg transition-all opacity-0 group-hover:opacity-100">
              <X className="w-5 h-5" />
            </button>
            <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-black/60 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-all">
              <p className="text-white text-sm font-medium truncate">
                {initialImage && typeof initialImage === 'string' && !initialImage.startsWith('http')
                  ? 'Emoji actual - Haz clic para cambiar'
                  : 'Emoji seleccionado'}
              </p>
            </div>
          </div>
        ) : (
          <div
            {...getRootProps()}
            className={`relative aspect-square rounded-xl mb-4 border-2 border-dashed cursor-pointer transition-all overflow-hidden
              ${isDragActive && !isDragReject ? "border-primary-500 bg-primary-50" : isDragReject ? "border-error bg-error/5" : "border-neutral-300 bg-linear-to-br from-neutral-50 to-neutral-100 hover:border-primary-400 hover:bg-primary-50/50"}
              ${errors.image ? "border-error" : ""}`}
          >
            <input {...getInputProps()} />
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
              {isDragActive && !isDragReject ? (
                <>
                  <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mb-4">
                    <Upload className="w-8 h-8 text-primary-600 animate-bounce" />
                  </div>
                  <p className="font-semibold text-primary-600 mb-1">¡Suelta la imagen aquí!</p>
                </>
              ) : isDragReject ? (
                <>
                  <div className="w-16 h-16 bg-error/10 rounded-full flex items-center justify-center mb-4">
                    <X className="w-8 h-8 text-error" />
                  </div>
                  <p className="font-semibold text-error mb-1">Archivo no válido</p>
                  <p className="text-xs text-neutral-500">Solo imágenes (máx. 5MB)</p>
                </>
              ) : (
                <>
                  <div className="w-16 h-16 bg-neutral-200 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary-100 transition-colors">
                    <ImageIcon className="w-8 h-8 text-neutral-400 group-hover:text-primary-600 transition-colors" />
                  </div>
                  <p className="font-semibold text-neutral-900 mb-1">
                    {initialImage ? 'Cambiar imagen' : 'Arrastra una imagen aquí'}
                  </p>
                  <p className="text-sm text-neutral-500 mb-4">o haz clic para seleccionar</p>
                  <div className="flex items-center justify-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg transition-all font-medium text-sm">
                    <Upload className="w-4 h-4" />
                    <span>{initialImage ? 'Cambiar Imagen' : 'Subir Imagen'}</span>
                  </div>
                  <p className="text-xs text-neutral-400 mt-4">JPG, PNG, GIF, WEBP (máx. 5MB)</p>
                </>
              )}
            </div>
          </div>
        )}

        {/* Error de imagen */}
        {errors.image && (
          <div className="flex items-start space-x-1 mb-4">
            <svg className="w-4 h-4 text-error mt-0.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
            <p className="text-error text-sm font-medium">{errors.image.message}</p>
          </div>
        )}

        <div>
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-semibold text-neutral-700">O elige un emoji</p>
            {selectedEmoji && (
              <div className="flex items-center space-x-1 text-success text-xs">
                <CheckCircle2 className="w-3 h-3" />
                <span className="font-medium">Seleccionado</span>
              </div>
            )}
          </div>

          {/* Emojis: handleEmojiClick viene del hook y actualiza el field image */}
          <div className="grid grid-cols-4 gap-2">
            {emojis.map((emoji, i) => (
              <button
                key={i}
                type="button"
                onClick={() => handleEmojiClick(emoji)}
                className={`cursor-pointer aspect-square rounded-lg text-3xl flex items-center justify-center transition-all relative ${
                  selectedEmoji === emoji ? "bg-primary-600 scale-105 shadow-lg ring-2 ring-primary-400 ring-offset-2 text-white" : "bg-neutral-100 hover:bg-neutral-200 hover:scale-105"
                }`}
              >
                {emoji}
                {selectedEmoji === emoji && (
                  <div className="absolute -top-1 -right-1 w-5 h-5 bg-success rounded-full flex items-center justify-center">
                    <CheckCircle2 className="w-3 h-3 text-white" />
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
