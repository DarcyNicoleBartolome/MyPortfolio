import { useState } from 'react'
import './CompSciSection.css'
import CompsciWork from '../Component/CompsciWork'
import { Link, useNavigate } from "react-router-dom";

import img_peek_1 from '../assets/project-2/GUI_test.png'
import img_peek_2 from '../assets/project-3/device.png'

// const content_list = 
// {
//   id
// }

function CompSciSection() {
  const [count, setCount] = useState(0)

  return (
    <div className='w-full h-full'>
      {/* <div>
         <button className='bg-blue-600'>hello there</button>
         "CompSciSection"
      </div> */}

        <Link to="/compsci_part">
          <div className="compsci-container">
            <div className="compsci-peek">
              <img src={img_peek_1} alt=""/>
              <div className="info_peek">
                <span className=''>Project 2</span>
                <span>Blender Tour</span>
                <span>October 21, 2026</span>
              </div>

            </div>
          </div>
        </Link>

        <div className="compsci-container">
          <div className="compsci-peek">
            <img src={img_peek_2} alt=""/>
            <div className="info_peek">
              <span className=''>Project 3</span>
              <span>Long-Distance Clink</span>
              <span>November 18, 2026</span>
            </div>

          </div>
        </div>

      {/* <CompsciWork /> */}
    </div>
  )
}

export default CompSciSection