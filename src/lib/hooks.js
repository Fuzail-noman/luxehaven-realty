import { useCallback, useEffect, useRef, useState } from 'react'
import api, { errMsg } from './api'

// Simple GET hook: const { data, loading, error, reload } = useApi('/properties', { params })
export function useApi(url, { params, enabled = true } = {}) {
  const [state, setState] = useState({ data: null, loading: enabled, error: null })
  const key = JSON.stringify([url, params])
  const reqId = useRef(0)

  const load = useCallback(async () => {
    if (!enabled || !url) return
    const id = ++reqId.current
    setState((s) => ({ ...s, loading: true, error: null }))
    try {
      const res = await api.get(url, { params })
      if (id === reqId.current) setState({ data: res.data, loading: false, error: null })
    } catch (e) {
      if (id === reqId.current) setState({ data: null, loading: false, error: errMsg(e) })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, enabled])

  useEffect(() => {
    load()
  }, [load])

  return { ...state, reload: load }
}

export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | LuxeHaven Realty` : 'LuxeHaven Realty | Luxury Homes Across the United States'
  }, [title])
}

export function useDebounce(value, delay = 400) {
  const [v, setV] = useState(value)
  useEffect(() => {
    const t = setTimeout(() => setV(value), delay)
    return () => clearTimeout(t)
  }, [value, delay])
  return v
}
