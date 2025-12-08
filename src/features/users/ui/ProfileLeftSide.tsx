import type { SetStateAction, Dispatch } from "react"
import { useRef } from "react"
import {
  Camera,
  ShoppingBag,
  Heart,
  CreditCard,
  LogOut,
  Edit2
} from 'lucide-react'
import type { User as UserType } from '../../../infraestructure/Types/User'
import { useUserOptions } from "../hooks/useUserOptions"

interface ProfileLeftSideProps {
  user: UserType
  isEditing: boolean
  setIsEditing: Dispatch<SetStateAction<boolean>>
}

export const ProfileLeftSide = ({ user, isEditing, setIsEditing }: ProfileLeftSideProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null)
  
  const { handleFileChange, logoutUser, previewUrl } = useUserOptions()

  const stats = [
    { label: "Pedidos", value: "24", icon: <ShoppingBag className="w-5 h-5" /> },
    { label: "Favoritos", value: "12", icon: <Heart className="w-5 h-5" /> },
    { label: "Puntos", value: "850", icon: <CreditCard className="w-5 h-5" /> }
  ]

  return (
    <div className="lg:col-span-1 space-y-6">
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <div className="text-center">
          <div className="relative inline-block">
            <img
              src={previewUrl || user?.photoURL || `https://ui-avatars.com/api/?name=${user?.username}&background=187DFF&color=fff&size=200`}
              alt="Avatar"
              className="w-24 h-24 rounded-full border-4 border-primary-100 object-cover"
            />
            {isEditing && (
              <>
                <button 
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="cursor-pointer absolute bottom-0 right-0 bg-primary-600 hover:bg-primary-700 text-white p-2 rounded-full shadow-lg transition-transform hover:scale-110 active:scale-95"
                >
                  <Camera className="w-4 h-4" />
                </button>
                <input 
                  type="file" 
                  ref={fileInputRef}
                  className="hidden" 
                  accept="image/*"
                  onChange={(e) => handleFileChange(e, user)}
                />
              </>
            )}
          </div>

          <h2 className="text-xl font-bold text-neutral-900 mt-4">{user?.username}</h2>
          <p className="text-neutral-500 text-sm">{user?.email}</p>

          <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-neutral-200">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <div className="inline-flex items-center justify-center w-10 h-10 bg-primary-50 text-primary-600 rounded-lg mb-2">
                  {stat.icon}
                </div>
                <div className="text-2xl font-bold text-neutral-900">{stat.value}</div>
                <div className="text-xs text-neutral-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={() => setIsEditing(!isEditing)}
          className="sm:hidden w-full mt-6 flex items-center justify-center space-x-2 bg-primary-50 hover:bg-primary-100 text-primary-600 px-4 py-3 rounded-lg transition-all font-medium"
        >
          <Edit2 className="w-4 h-4" />
          <span>{isEditing ? 'Cancelar' : 'Editar Perfil'}</span>
        </button>

        <button
          className="cursor-pointer w-full mt-4 flex items-center justify-center space-x-2 text-error hover:bg-error/10 px-4 py-3 rounded-lg transition-all font-medium"
          onClick={logoutUser}
        >
          <LogOut className="w-4 h-4" />
          <span>Cerrar Sesión</span>
        </button>
      </div>
    </div>
  )
}