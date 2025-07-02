"use server"

import LiveLecture from '@/components/learning/lecture/liveLecture'
import React from 'react'

function LecturePage({ params }: {params:any}) {
  
  return (
    <LiveLecture params={params}/>
  )
}

export default LecturePage