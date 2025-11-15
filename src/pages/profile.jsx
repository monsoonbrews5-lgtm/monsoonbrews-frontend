import React from 'react'
import { useAuth } from '../services/AuthContext'

export default function Profile(){
  const { isAuthenticated, authLoading, authError, getProfile } = useAuth()
  const [profile, setProfile] = React.useState(null)
  const [error, setError] = React.useState(null)

  React.useEffect(() => {
    let mounted = true
    const load = async () => {
      try {
        const data = await getProfile()
        if (mounted) setProfile(data)
      } catch (e) {
        if (mounted) setError(e.message || 'Failed to load profile')
      }
    }
    if (isAuthenticated) load()
    return () => { mounted = false }
  }, [isAuthenticated, getProfile])

  if (!isAuthenticated) {
    return (
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow">
        <h2 className="text-2xl font-bold">Not logged in</h2>
        <p className="text-sm text-gray-600 mt-2">Please login to view your profile.</p>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow">
      <h2 className="text-2xl font-bold mb-4">My Profile</h2>
      {authError && <div className="text-sm text-red-600 mb-3">{authError}</div>}
      {error && <div className="text-sm text-red-600 mb-3">{error}</div>}
      {authLoading && <div className="text-sm text-gray-600 mb-3">Loading profile...</div>}

      {profile && (
        <div className="space-y-2">
          <div className="flex justify-between"><span className="text-gray-600">Name</span><span className="font-medium">{profile.name}</span></div>
          <div className="flex justify-between"><span className="text-gray-600">Customer type</span><span className="font-medium capitalize">{profile.customer_type}</span></div>
          {profile.customer_type === 'individual' && (
            <div className="flex justify-between"><span className="text-gray-600">Billing email</span><span className="font-medium">{profile.billing_email}</span></div>
          )}
          {profile.customer_type === 'business' && (
            <>
              <div className="flex justify-between"><span className="text-gray-600">Business name</span><span className="font-medium">{profile.name}</span></div>
              <div className="flex justify-between"><span className="text-gray-600">VAT number</span><span className="font-medium">{profile.vat_number}</span></div>
              <div className="flex justify-between"><span className="text-gray-600">Billing email</span><span className="font-medium">{profile.billing_email}</span></div>
            </>
          )}
        </div>
      )}
    </div>
  )
}
