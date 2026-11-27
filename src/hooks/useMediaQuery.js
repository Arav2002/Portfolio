import { useEffect, useState } from 'react'

export default function useMediaQuery(query) {
  const [match, setMatch] = useState(() => matchMedia(query).matches)
  useEffect(() => {
    const m = matchMedia(query)
    const h = () => setMatch(m.matches)
    m.addEventListener('change', h)
    h()
    return () => m.removeEventListener('change', h)
  }, [query])
  return match
}
