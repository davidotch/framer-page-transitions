import React from 'react'
import { SocialList } from '../Datas/social'
import transition from '../transition'

const Home = () => {
  return (
    <main className='home'>
      <div className='social'>
        <ul>
          {SocialList.map((item, index) => {
            return (
              <li key={index} className={item.cName}>
                <a href={item.path} target='_blank' rel='noreferrer'>
                  <span>{item.title}</span>
                  {item.icon}
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </main>
  )
}

export default transition(Home)
