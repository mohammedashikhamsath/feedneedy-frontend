import React from 'react'
import { useNavigate } from 'react-router-dom'
import './LandingPage.css'
import logo from '../images/logo.png'
import main from '../images/main.png'
import r1 from '../images/R1.png'
import r2 from '../images/R2.png'
import r3 from '../images/R3.png'
import r4 from '../images/R4.png'
import r5 from '../images/R5.png'
import r6 from '../images/R6.png'
import r7 from '../images/R7.png'
import m1 from '../images/m1.png'
import m2 from '../images/m2.png'
import m3 from '../images/m3.png'
import m4 from '../images/m4.png'
import m5 from '../images/m5.png'
import m6 from '../images/m6.png'
import i1 from '../images/i1.png'
import g1 from '../images/g1.png'
import g2 from '../images/g2.png'
import g3 from '../images/g3.png'
import tri from '../images/tri.png'
import fb from '../images/fb.png'
import wp from '../images/wp.png'

const LandingPage = () => {
  const navigate = useNavigate();
  function sub(){
    navigate('/create')
  }
  return (
    <div className="landing-wrapper">
      <div className='nav-section'>
        <div className='nav-main'>
          <img src={logo} alt='logo' />
          <p>FeedNeedy</p>
        </div>
        <div className='nav-main2'>
          <nav>
            <button onClick={() => document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' })}>Home</button>
            <button onClick={() => document.getElementById('who')?.scrollIntoView({ behavior: 'smooth' })}>Who are we?</button>
            <button onClick={() => document.getElementById('impact')?.scrollIntoView({ behavior: 'smooth' })}>Impact</button>
            <button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>Contact</button>
          </nav>
        </div>
      </div>
      <div className='main' id='home'>
        <div className='main1'>
          <button onClick={sub}>Create Account</button>
          <p style={{ color: '#000', lineHeight: '0.2', fontSize: '48px' }}>No One Should Go to Bed Hungry</p>
          <p style={{ color: '#562F1C', fontSize: '38px' }}>Your surplus is someone’s<br /> yearning - join us to fulfill it.</p>
        </div>
        <div className='main2'>
          <img className='mimg' src={main} alt='main' />
        </div>

        <div className='absolute-images'>
          <img className='r1' src={r1} alt='r1' />
          <img className='r2' src={r2} alt='r2' />
          <img className='r3' src={r3} alt='r3' />
          <img className='r4' src={r4} alt='r4' />
          <img className='r5' src={r5} alt='r5' />
          <img className='r6' src={r6} alt='r6' />
          <img className='r7' src={r7} alt='r7' />
        </div>
      </div>

      <div className='img-container'>
        <div className='img-slider'>
          {[m1, m2, m3, m4, m5, m6, m1, m2, m3, m4, m5, m6].map((img, index) => (
            <img src={img} key={index} alt={`m${index}`} className={img === m3 ? 'm3' : img === m6 ? 'm6' : ''} />
          ))}
        </div>
      </div>

      <div className='imp' id='impact'>
        <p>“The impact we wish to create”</p>
      </div>

      <div className='impact' id='who'>
        <img src={i1} alt='i1' />
        <p>who are we?</p>
      </div>

      <div className='content'>
        <p>We are a passionate team of innovators, technologists, and social <br />activists dedicated to ending hunger through community-driven<br /> solutions and smart technology.</p>
        <p style={{ color: '#5F1A1A', fontSize: '48px', lineHeight: '0.2' }}>Our Mission </p>
        <p>To bridge the gap between surplus food and people in need by<br /> empowering donors, receivers, and volunteers to connect on a<br /> single, easy-to-use platform.</p>
        <p style={{ color: '#5F1A1A', fontSize: '48px', lineHeight: '0.2' }}>Our Vision </p>
        <p>A world where no meal goes to waste and no person goes hungry.!</p>
        <p style={{ color: '#5F1A1A', fontSize: '48px', lineHeight: '0.2' }}>Our Value </p>
        <div className='tcon'>
          <p><span style={{ color: '#5F1A1A' }}>Compassion:</span> Putting people first in everything we do.</p>
          <p><span style={{ color: '#5F1A1A' }}>Sustainability:</span> Reducing food waste for a healthier planet.</p>
          <p><span style={{ color: '#5F1A1A' }}>Collaboration:</span> Uniting communities to create lasting impact.</p>
        </div>
      </div>

      <div className='gcon'>
        <img src={g1} alt='g1' />
        <img src={g2} alt='g2' />
        <img src={g3} alt='g3' />
      </div>

      <div className='gcon1'>
        <img src={logo} alt='logo' />
        <p>FeedNeedy</p>
      </div>

      <p style={{ color: '#310404', fontWeight: '200', textAlign: 'center', fontSize: '24px', marginTop: '-5px' }}>
        Ending hunger, one meal at a time.
      </p>

      <div className='foot' id='contact'>
        <div>
          <p>Quick Links<br />
            <a href="#home">• Home</a><br />
            <a href="#who">• Who Are We</a><br />
            <a href="#impact">• Impact</a><br />
            <a href="#involved">• Get Involved</a><br />
            <a href="#contact">• Contact</a>
          </p>
        </div>
        <div>
          <p>Get Involved<br />
            ✓ Donate<br />
            ✓ Volunteer<br />
            ✓ Partner with Us
          </p>
        </div>
        <div>
          <p>Contact Us<br />
            📍 Salem, Tamil Nadu<br />
            📞 +91 98765 43210<br />
            📧 contact@feedtheneedy.org
          </p>
        </div>
        <div>
          <p>Follow us</p>
          <img src={fb} alt='fb' />
          <img src={wp} alt='wp' style={{ marginLeft: '10px' }} />
        </div>
      </div>

      <p style={{ color: '#400B0B', fontSize: '24px', fontWeight: '300', marginTop: '50px', textAlign: 'center' }}>
        © 2025 Feed the Needy. All rights reserved.
      </p>

      <div className='tricon'>
        <img src={tri} alt='tri' className='tri' />
      </div>
    </div>
  )
}

export default LandingPage