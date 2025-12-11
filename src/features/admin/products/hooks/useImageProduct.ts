import { useState, useEffect, useMemo, useRef } from "react"
import type { UseFormSetValue } from "react-hook-form"
import type { NewProductType } from "../schemas/NewProductSchema"
import { isImageUrl } from "../utils/IsImageURL"

interface Props {
  setValue: UseFormSetValue<NewProductType>
  initialImage?: string | File
}

// Función helper para determinar el estado inicial
const getInitialState = (initialImage?: string | File) => {
  if (!initialImage) {
    return { image: null, emoji: "" }
  }
  
  if (initialImage instanceof File) {
    return { image: null, emoji: "", file: initialImage }
  }
  
  if (typeof initialImage === 'string') {
    if (isImageUrl(initialImage)) {
      return { image: initialImage, emoji: "" }
    } else {
      return { image: null, emoji: initialImage }
    }
  }
  
  return { image: null, emoji: "" }
}

export const useImageProduct = ({ setValue, initialImage }: Props) => {
  // Calcular el estado inicial de manera segura
  const initialState = useMemo(() => getInitialState(initialImage), [initialImage])
  
  const [selectedImage, setSelectedImage] = useState<string | null>(initialState.image)
  const [selectedEmoji, setSelectedEmoji] = useState<string>(initialState.emoji)
  const previousInitialImage = useRef(initialImage)

  // Actualizar el estado cuando cambia initialImage (importante para cuando se carga el producto)
  useEffect(() => {
    // Comparar si el valor realmente cambió
    const prevValue = previousInitialImage.current
    const currentValue = initialImage
    
    // Si ambos son strings, comparar el valor
    if (typeof prevValue === 'string' && typeof currentValue === 'string') {
      if (prevValue === currentValue) {
        return
      }
    }
    // Si ambos son Files, comparar nombre y tamaño
    else if (prevValue instanceof File && currentValue instanceof File) {
      if (prevValue.name === currentValue.name && prevValue.size === currentValue.size) {
        return
      }
    }
    // Si son del mismo tipo y ambos son null/undefined
    else if (prevValue === currentValue) {
      return
    }
    
    previousInitialImage.current = initialImage

    // Actualizar de forma asíncrona para evitar setState síncrono
    const timeoutId = setTimeout(() => {
      if (initialImage) {
        if (initialImage instanceof File) {
          // Para archivos, leer y mostrar preview
          const reader = new FileReader()
          reader.onloadend = () => {
            setSelectedImage(reader.result as string)
            setSelectedEmoji("")
          }
          reader.readAsDataURL(initialImage)
          setValue("image", initialImage, { shouldValidate: false })
        } else if (typeof initialImage === 'string') {
          // Para strings, verificar si es URL o emoji
          const isUrl = isImageUrl(initialImage)
          if (isUrl) {
            setSelectedImage(initialImage)
            setSelectedEmoji("")
          } else if (initialImage.trim().length > 0) {
            // Solo establecer emoji si no está vacío
            setSelectedImage(null)
            setSelectedEmoji(initialImage)
          } else {
            // Si está vacío, limpiar todo
            setSelectedImage(null)
            setSelectedEmoji("")
          }
          setValue("image", initialImage, { shouldValidate: false })
        }
      } else {
        // Si no hay initialImage, limpiar todo
        setSelectedImage(null)
        setSelectedEmoji("")
      }
    }, 0)

    return () => clearTimeout(timeoutId)
  }, [initialImage, setValue])

  const handleEmojiClick = (emoji: string) => {
    setSelectedEmoji(emoji)
    setSelectedImage(null)
    setValue("image", emoji, { shouldValidate: true })
  }

  const handleRemoveImage = () => {
    setSelectedImage(null)
    setSelectedEmoji("")
    setValue("image", "")
  }

  const handleRemoveEmoji = () => {
    setSelectedEmoji("")
    setSelectedImage(null)
    setValue("image", "")
  }

  const handleFileSelect = (file: File) => {
    const reader = new FileReader()
    reader.onloadend = () => {
      setSelectedImage(reader.result as string)
      setSelectedEmoji("")
      setValue("image", file, { shouldValidate: true })
    }
    reader.readAsDataURL(file)
  }

  return {
    handleEmojiClick,
    handleRemoveImage,
    handleRemoveEmoji,
    handleFileSelect,
    selectedImage,
    selectedEmoji,
  }
}
