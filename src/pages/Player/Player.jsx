import { useState } from 'react'
import React, { useEffect } from 'react'
import './Player.css'
import back_arrow_icon from '../../assets/back_arrow_icon.png'
import { useNavigate, useParams } from 'react-router-dom'

const Player = () => {
  const navigate = useNavigate()
  const {id} = useParams()
  const [apiData, setApiData] = useState({
    name: "",
    key: "",
    published_at: "",
    typeof: "",
  }) 

  const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI0MjM2Yjc3ZmY5Njc4ZGYyMTUyY2ViZmZlMThhMDg4NiIsIm5iZiI6MTc2MzU0MjY5MC45NTYsInN1YiI6IjY5MWQ4NmEyNTJiNWU4YjVmZDJjOWNkOSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.AkNeQ17_s5KkXqZovJp1IKGV4RVGcuWKTj8BdV7_i5U'
  }
};

useEffect(()=> {
  fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
  .then(res => res.json())
  .then(res => setApiData(res.results[0]))
  .catch(err => console.error(err));
},[])

  return (
    <div className='player'>
      <img 
      src={back_arrow_icon} 
      alt="" 
      onClick={() => navigate('/')}
      />
      <iframe 
      width='90%' 
      height={'90%'}
      src={`https://www.youtube.com/embed/${apiData.key}`}
      title='trailer'
      frameBorder={'0'}
      allowFullScreen
      ></iframe>
      <div className="player-info">
        <p>{apiData.published_at.slice(0,10)}</p>
        <p>{apiData.name}</p>
        <p>{apiData.type}</p>
      </div>

    </div>
  )
}

export default Player