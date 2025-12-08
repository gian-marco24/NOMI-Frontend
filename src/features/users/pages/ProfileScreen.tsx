import { useState } from 'react'
import {
  User,
  Mail,
  Phone,
  MapPin,
  Edit2
} from 'lucide-react'
import { AccountSettings } from '../ui/AccountSettings'
import { EditUserInfo } from '../ui/EditUserInfo'
import { useAuth } from '../../../infraestructure/context'
import type { User as UserType } from '../../../infraestructure/Types/User'
import { ProfileLeftSide } from '../ui/ProfileLeftSide'

export const ProfileScreen = () => {
  const [isEditing, setIsEditing] = useState(false)
  const { user } = useAuth()

  return (
    <div className="min-h-screen bg-background-secondary">
      <div className="bg-linear-to-r from-primary-600 to-primary-800 pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white">Mi Perfil</h1>
              <p className="text-primary-100 mt-1">Gestiona tu información personal</p>
            </div>
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="cursor-pointer hidden sm:flex items-center space-x-2 bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg transition-all backdrop-blur-sm"
            >
              <Edit2 className="w-4 h-4" />
              <span>{isEditing ? 'Cancelar' : 'Editar Perfil'}</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 pb-12">
        <div className="grid lg:grid-cols-3 gap-6">
          <ProfileLeftSide 
            user={user as UserType}
            isEditing={isEditing}
            setIsEditing={setIsEditing}
          />

          <div className="lg:col-span-2 space-y-6">
            {isEditing ? (
              <EditUserInfo
                userData={user as UserType}
                setIsEditing={setIsEditing}
              />
            ) : (
              <>
                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <h3 className="text-xl font-bold text-neutral-900 mb-6">
                    Información Personal
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3 p-4 bg-neutral-50 rounded-lg">
                      <div className="w-10 h-10 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center shrink-0">
                        <User className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-neutral-500">Nombre de Usuario</p>
                        <p className="font-semibold text-neutral-900">{user?.username}</p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3 p-4 bg-neutral-50 rounded-lg">
                      <div className="w-10 h-10 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center shrink-0">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-neutral-500">Email</p>
                        <p className="font-semibold text-neutral-900">{user?.email}</p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3 p-4 bg-neutral-50 rounded-lg">
                      <div className="w-10 h-10 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center shrink-0">
                        <Phone className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-neutral-500">Teléfono</p>
                        <p className="font-semibold text-neutral-900">{user?.phone ? user.phone : 'No proporcionado'}</p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3 p-4 bg-neutral-50 rounded-lg">
                      <div className="w-10 h-10 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center shrink-0">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-neutral-500">Dirección</p>
                        <p className="font-semibold text-neutral-900">{user?.address ? user.address : 'No proporcionado'}</p>
                      </div>
                    </div>
                  </div>
                </div>
                <AccountSettings />
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}