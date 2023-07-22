import React, { useEffect, useState } from "react"
import Image from "next/image"

const ImageWithFallback = (props) => {
  const { src, fallbackSrc, ...rest } = props
  const [imgSrc, setImgSrc] = useState(src)

  return (
    <Image
      {...rest}
      src={`https://assets.forbiddenverse.world/${imgSrc}`}
      onError={() => {
        setImgSrc(fallbackSrc)
      }}
      alt="next-image"
    />
  )
}

export default ImageWithFallback
