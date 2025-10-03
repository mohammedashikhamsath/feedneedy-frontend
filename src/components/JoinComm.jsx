import React from 'react'
import './JoinComm.css'
import logo from '../images/logo.png'
import img1 from '../images/img1.png'
import img2 from '../images/img2.png'
import img3 from '../images/img3.png'
const JoinComm = () => {
  return (
    <div>
        <div className='logo-con'>
                <img src={logo} alt='logo' />
                <p>FeedNeedy</p>
              </div>
              <div className='cimg'>
                <img src={img1} alt='img1'/>
                <img src={img2} alt='img2'/>
                <img src={img3} alt='img3'/>
              </div>
              <div className='main-con'>
                <p className='txt'>Join an Existing community</p>
                <div  className='form-con3'>
                    <form>
                        <label>Choose Locality: </label><br/>
                        <input type='text'/><br/>
                        <label>Existing Team: </label><br/>
                            <select>
                            <option value="">-- Select Team --</option>
                            <option value="team1">Team A</option>
                            <option value="team2">Team B</option>
                            <option value="team3">Team C</option>
                            </select>
                    </form>
                    <div className='jbut'>
                        <button>Join</button>
                    </div>
                </div>
              </div>
    </div>
  )
}

export default JoinComm
