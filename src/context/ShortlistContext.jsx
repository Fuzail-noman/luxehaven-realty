import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import api, { errMsg } from '../lib/api'
import { useAuth } from './AuthContext'

// Favorites (saved homes) + Compare list.
const ShortlistContext = createContext(null)

const read = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key)) || []
  } catch {
    return []
  }
}

export const MAX_COMPARE = 3

export function ShortlistProvider({ children }) {
  const { user } = useAuth()
  const [favorites, setFavorites] = useState(() => read('lh_favs'))
  const [compare, setCompare] = useState(() => read('lh_compare'))

  // When a user logs in, merge guest favorites into the account and use the account list.
  useEffect(() => {
    if (!user) {
      setFavorites(read('lh_favs'))
      return
    }
    const guest = read('lh_favs')
    if (guest.length) {
      api
        .post('/users/favorites/sync', { ids: guest })
        .then((res) => {
          setFavorites(res.data.favorites)
          localStorage.removeItem('lh_favs')
        })
        .catch(() => setFavorites((user.favorites || []).map(String)))
    } else {
      setFavorites((user.favorites || []).map(String))
    }
  }, [user])

  const toggleFavorite = useCallback(
    async (id) => {
      const has = favorites.includes(id)
      if (user) {
        try {
          const res = await api.post(`/users/favorites/${id}`)
          setFavorites(res.data.favorites)
          toast.success(res.data.saved ? 'Saved to your favorites' : 'Removed from favorites')
        } catch (e) {
          toast.error(errMsg(e))
        }
      } else {
        const next = has ? favorites.filter((f) => f !== id) : [...favorites, id]
        setFavorites(next)
        localStorage.setItem('lh_favs', JSON.stringify(next))
        toast.success(has ? 'Removed from favorites' : 'Saved. Log in to keep it across devices')
      }
    },
    [favorites, user]
  )

  const toggleCompare = useCallback(
    (id) => {
      setCompare((prev) => {
        if (prev.includes(id)) {
          const next = prev.filter((c) => c !== id)
          localStorage.setItem('lh_compare', JSON.stringify(next))
          return next
        }
        if (prev.length >= MAX_COMPARE) {
          toast.error(`You can compare up to ${MAX_COMPARE} properties`)
          return prev
        }
        const next = [...prev, id]
        localStorage.setItem('lh_compare', JSON.stringify(next))
        toast.success('Added to compare')
        return next
      })
    },
    []
  )

  const clearCompare = useCallback(() => {
    setCompare([])
    localStorage.removeItem('lh_compare')
  }, [])

  const value = useMemo(
    () => ({
      favorites,
      compare,
      isFavorite: (id) => favorites.includes(id),
      isCompared: (id) => compare.includes(id),
      toggleFavorite,
      toggleCompare,
      clearCompare,
    }),
    [favorites, compare, toggleFavorite, toggleCompare, clearCompare]
  )

  return <ShortlistContext.Provider value={value}>{children}</ShortlistContext.Provider>
}

export const useShortlist = () => useContext(ShortlistContext)
