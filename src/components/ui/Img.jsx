import { useState } from 'react'
import { IMG, photo } from '../../data/images'

/** Lazy, fading image with a lavender placeholder. `src` is a key of IMG. */
export default function Img({ src, w = 900, alt = '', className = '', ...rest }) {
  const [state, setState] = useState('loading')
  return (
    <div className={`${/(^|[ !])(absolute|fixed)(\s|$)/.test(className) ? '' : 'relative'} overflow-hidden bg-surface-2 ${className}`}>
      {state !== 'error' && (
        <img
          src={photo(IMG[src], w)}
          alt={alt}
          loading="lazy"
          decoding="async"
          onLoad={() => setState('ok')}
          onError={() => setState('error')}
          className={`h-full w-full object-cover transition-opacity duration-700 ${state === 'ok' ? 'opacity-100' : 'opacity-0'}`}
          {...rest}
        />
      )}
    </div>
  )
}
