import React from 'react'
import { useParams } from 'react-router-dom'

const Repository = () => {
  const userRepoDetails = useParams()

  return (
    <div>Repository</div>
  )
}

export default Repository