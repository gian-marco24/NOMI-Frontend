import { useState, useRef, type ChangeEvent } from "react"
import { helper } from "../../../infraestructure/helper"
import { useNavigate } from "react-router-dom"
import { useApi } from "../../../infraestructure/services/useApi"
import { AxiosHeaders, type Method } from "axios"
import { type User } from "../../../infraestructure/Types/User.d"

export const useUserOptions = () => {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const navigate = useNavigate()

  const apiRef = useRef({
    autoFetch: false,
    params: {
      method: "POST" as Method,
      url: "/user/profile-image",
    }
  });

  const { handleCall, loading } = useApi<string>(apiRef);

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>, user: User) => {
    const file = e.target.files?.[0]
    if (!file) return

    const alertID = helper.utils.alert.loading('Subiendo imagen...')

    // Validación rápida de UX
    if (!file.type.startsWith('image/')) {
      helper.utils.alert.error('Por favor, selecciona una imagen válida')
      return
    }

    const localUrl = URL.createObjectURL(file);
    setPreviewUrl(localUrl);

    try {
      const form = new FormData();
      form.append("image", file);

      const headers = new AxiosHeaders({ "Content-Type": "multipart/form-data" })

      const res = await handleCall({
        body: form,
        method: "POST",
        headers: headers
      });

      if (res.data) {
        const imageUrl = res.data;
        await helper.collections.users.updateUser(user.uid, { photoURL: imageUrl })
        helper.utils.alert.update(alertID, '¡Foto actualizada!', 'success')
      }
    } catch (error) {
      helper.utils.alert.update(alertID, helper.utils.error.getFirebaseErrorMessage(error), 'error')
    }
  }

  const logoutUser = async () => {
    const alertID = helper.utils.alert.loading('Cerrando Sesion...')
    await helper.auth.logout()
    helper.utils.alert.update(alertID, '¡Sesion Cerrada con exito!', 'success', 4000)
    setTimeout(() => navigate('/login'), 2000)
  }

  return {
    handleFileChange,
    logoutUser,
    previewUrl,
    loading
  }
}