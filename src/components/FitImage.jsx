import { useState } from 'react'

// Shows the whole picture inside a fixed frame. A photo whose shape is already
// close to the frame fills it edge to edge (losing at most a sliver); anything
// else — slides, screenshots, tall phone shots — is shown complete on a quiet
// mat instead of being cropped. Until the size is known it plays safe and fits.
const TOLERANCE = 0.08

export function useFit(frameRatio) {
  const [fit, setFit] = useState('contain')
  const onLoad = (e) => {
    const { naturalWidth: w, naturalHeight: h } = e.currentTarget
    if (!w || !h) return
    setFit(Math.abs(w / h / frameRatio - 1) <= TOLERANCE ? 'cover' : 'contain')
  }
  return [fit, onLoad]
}

export default function FitImage({ src, alt = '', frameRatio, className = '', ...rest }) {
  const [fit, onLoad] = useFit(frameRatio)
  return (
    <img
      src={src}
      alt={alt}
      onLoad={onLoad}
      className={`h-full w-full ${fit === 'cover' ? 'object-cover' : 'object-contain'} ${className}`}
      {...rest}
    />
  )
}
