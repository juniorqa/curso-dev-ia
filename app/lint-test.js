import { useState } from "react"

export default function LintTest({ show }) {
  if (show) {
    const [count, setCount] = useState(0)
    return <button onClick={() => setCount(count+1)}>{count}</button>
  }
  return null
}
