import React from 'react'

function page() {
  return (
    <div>
      
      <h1>Weekly Test</h1>
      <p>Welcome to the weekly test page.</p>
      <button onClick={() => alert('Test started!')}>Start Test</button>
      <button onClick={() => alert('Test cancelled!')}>Cancel Test</button>
      <button onClick={() => alert('Test results submitted!')}>Submit Results</button>
      <button onClick={() => alert('Test review initiated!')}>Review Test</button>
      <button onClick={() => alert('Test feedback submitted!')}>Submit Feedback</button>
      <button onClick={() => alert('Test ended!')}>End Test</button>
    </div>
  )
}

export default page
