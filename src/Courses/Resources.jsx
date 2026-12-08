import React, { useContext } from 'react'
import { CollegeContext } from '../Collegecontext'

function Resources() {
    const college=useContext(CollegeContext)
    console.log(college)
  return (
    <div>Resources</div>
  )
}

export default Resources