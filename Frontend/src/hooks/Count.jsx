
import { useState, useEffect } from 'react'

const Count = () => {
  const [count, setCount] = useState(0)
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    console.log("From UseEffect")
  }, [])

  const buttonStyle = {
    padding: '10px 20px',
    margin: '10px',
    backgroundColor: '#000000',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '16px'
  }

  return (
    <div style={{ textAlign: 'center', padding: '30px' }}>

      <h2>Count: {count}</h2>

      <button
        style={buttonStyle}
        onClick={() => setCount(prev => prev + 1)}
      >
        Increase
      </button>

      <button
        style={{...buttonStyle, backgroundColor: 'black'}}
        onClick={() => setCount(0)}
      >
        Reset
      </button>

      <button
        style={{...buttonStyle, backgroundColor: 'black'}}
        onClick={() => setIsVisible(prev => !prev)}
      >
        Toggle
      </button>

      {isVisible && (
        <p>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit.
          Blanditiis id illo velit dolorum vero voluptatibus commodi
          architecto sunt dolor quod, quidem eligendi sapiente quam
          earum iure ex cumque aperiam totam.
        </p>
      )}

    </div>
  )
}

export default Count
