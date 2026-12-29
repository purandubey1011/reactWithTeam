import { useEffect, useState } from 'react'

const Gallery = () => {
  const [isJohn, setIsJohn] = useState(false)
  const [isDark, setIsDark] = useState(false)

  // Runs when the component appears and each time isDark changes.
  // The returned function runs before the next effect and when the component is hidden.
  // Open the browser console to watch the order.
  useEffect(() => {
    console.log('effect: created')
    return () => console.log('effect: cleaned up')
  }, [isDark])

  return (
    <div className='list-group'>
      <h2>User: {isJohn ? 'John' : 'Anney'}</h2>
      <button className='btn btn-outline-dark mb-3' onClick={() => setIsJohn(!isJohn)}>
        Change user (effect does not run)
      </button>

      <h2>Theme: {isDark ? 'Dark' : 'Light'}</h2>
      <button className='btn btn-outline-dark' onClick={() => setIsDark(!isDark)}>
        Change theme (effect runs again)
      </button>
    </div>
  )
}

export default Gallery
