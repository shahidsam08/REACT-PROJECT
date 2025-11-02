import "./Header.css";
import { Link } from "react-router";

function Header() {
  const imageurl =
    "https://cdn.prod.website-files.com/5ff3926f03b3ba26b7d639cb/60c388bf3c3ae4d1d10653e7_Abstract_Wordmark-White.svg";
  return (
    <header>
        <div className="firstnav">
          <Link to="/">
            <img src={imageurl} alt="companylogo" width={120} />
          </Link>
          <span className="divider"> | </span>
          <Link to="/helpcenter" className="help-center"> Help Center</Link>
        </div>
        <div className="secondnav">
          <div>
            <input className="search-button" type="search" placeholder="Search" />
          </div>
          <div>
            <Link to="/submitrequest">
              <button className="submit-button">Submit a request</button>
            </Link>
          </div>
          <div>
            <Link className="signin-button" to="/signin">Sign in</Link>
          </div>
        </div>
    </header>
  );
}

export default Header;
