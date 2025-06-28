
import LiveLecture from '@/components/learning/lecture/liveLecture'
import React from 'react'

function LecturePage({ params }: { params: { slug: string } }) {
  
  return (
    <LiveLecture params={params}/>
  )
}

export default LecturePage