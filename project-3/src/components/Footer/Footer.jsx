import { Link } from 'react-router'
import './footer.css'

function Footer() {
  const imageurl =
    "https://cdn.prod.website-files.com/5ff3926f03b3ba26b7d639cb/60c388bf3c3ae4d1d10653e7_Abstract_Wordmark-White.svg";
  return (
    <footer>
      <div className='first-side-footer'>
        <div>
          <h2>Abstract</h2>
          <Link to='/starttrial'>Start Trial</Link>
          <Link to='/pricing'>Pricing</Link>
          <Link to='/download'>Download</Link>
        </div>
        <div>
          <h2>Resources</h2>
          <Link to='/blogs'>Blog</Link>
          <Link to='/helpcenter'>Help Center</Link>
          <Link to='/releasenotes'>Release Notes</Link>
          <Link to='status'>Status</Link>
        </div>
        <div>
          <h2>Community</h2>
          <Link to='twitter'>Twitter</Link>
          <Link to='/linkedin'>LinkedIn</Link>
          <Link to='/facebook'>Facebood</Link>
          <Link to='/dribble'>Dribble</Link>
          <Link to='/podcast'>Podcast</Link>
        </div>
        <div>
          <div>
            <h2>Company</h2>
            <Link to='/aboutus'>About us</Link>
            <Link to='/career'>Career</Link>
            <Link to='/legal'>Legal</Link>
          </div>
          <div>
            <h3>Contact us</h3>
            <Link to="/mail">info@goabstract.com</Link>
          </div>
        </div>
      </div>
      <div className='second-side-footer'>
        
          <img src={imageurl} alt="abstractphoto" width={150} />
        
        <p>&copy; Copyright 2025</p>
        <p>Abstract Studio Design, Inc.</p>
        <p>All rights reserved</p>
      </div>

      <Link to='/gethelp' ><button className='get-help'>&#x24D8; Help</button></Link>
    </footer>
  );
}

export default Footer;
