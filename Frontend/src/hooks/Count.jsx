
import { useState } from 'react'

const Count = () => {
  const [count, setCount] = useState(0)
  const [isVisible, setIsVisible] = useState(true)

  return (
    <div>
      <h2>Count: {count}</h2>

      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>

      <button onClick={() => setCount(0)}>
        Reset
      </button>

      <button onClick={() => setIsVisible(!isVisible)}>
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



//   const [count, setCount] = useState(0)

//   return (
//     <div>
//       <h2>Count: {count}</h2>
//       <Button
//         type="button"
//         onClick={() => setCount((currentCount) => currentCount + 1)}
//       >
//         Increase
//       </Button>
//     </div>
//   )
// }

