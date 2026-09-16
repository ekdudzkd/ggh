import { useState } from 'react'

interface ThumbnailProps {
  src: string | null | undefined
  alt?: string | undefined
  /** 사진이 없을 때 자리에 남길 문구 */
  label?: string | undefined
  loading?: 'eager' | 'lazy' | undefined
}

/**
 * 상품 사진 한 장.
 *
 * 주소는 있는데 파일이 없을 때(404) 브라우저 기본 깨진 아이콘이 뜨지 않게
 * 막습니다. 로컬 개발에서는 업로드 파일이 임시 폴더에 쌓이는데 OS 가 그
 * 폴더를 정리하면 DB 의 thumbnailUrl 만 남고 파일이 사라집니다. 그때
 * 화면 전체가 고장 난 것처럼 보이던 문제를 줄입니다.
 *
 * 실패를 boolean 이 아니라 "실패한 주소" 로 들고 있습니다. 갤러리처럼 같은
 * 자리에서 사진을 바꿔 끼우는 곳이 있어서, boolean 이면 앞 사진의 실패가
 * 다음 사진까지 가립니다.
 */
export function Thumbnail({ src, alt = '', label = '이미지 없음', loading }: ThumbnailProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null)

  if (src === null || src === undefined || src === failedSrc) {
    return <span className="thumb-empty">{label}</span>
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      onError={() => {
        setFailedSrc(src)
      }}
    />
  )
}
