import Link from 'next/link'
import { useEffect, useState } from 'react'

const linkStyle = { marginRight: 15 }

export default function Header() {
  const [characterId, setCharacterId] = useState(1)
  useEffect(() => {
    setCharacterId(Math.floor(Math.random() * 86) + 1)
  }, [])
  return (
    <div>
      <Link href="/" style={linkStyle}>Home</Link>
      <Link as={`/person/${characterId}`} href={`/details?id=${characterId}&format=json`} style={linkStyle}>
        Details for a Random Character
      </Link>
    </div>
  )
}
