import { Link } from "react-router";
import "./Submitrequest.css";
import { useState } from "react";


// Submit request page.

function Submitrequest() {

  const [ bgcolor , setbgcolor ] = useState('white');
  const [ textcolor, setTextcolor ] = useState("black");

  function changecolor () {
    if(bgcolor === 'white' && textcolor === 'black') {
      setbgcolor("#4c5fd5")
      setTextcolor('white')
    } else {
      setbgcolor('white')
      setTextcolor('black')
    }
  }

  function changecolor2 () {
    if(bgcolor === 'white' && textcolor === 'black') {
      setbgcolor("#4c5fd5")
      setTextcolor('white')
    } else {
      setbgcolor('white')
      setTextcolor('black')
    }
  }

  const linkcolor = {
    backgroundColor : bgcolor,
    padding : "0.5rem",
    borderRadius : "0.6rem",
    color : textcolor,
    width : "fit-content",
  }
  return (
    <main>
      {/* section first of the abstract support. */}
      <section className="abstractsupport">
        <div className="abstractsupport-link">
          <Link to="/">Abstract </Link> &nbsp; <span>&gt;</span>&nbsp;
          <Link to="/abstractsupport">Abstract support</Link>&nbsp;
          <span>&gt;</span>&nbsp;
          <Link to="/abstractsupport">Abstract support</Link>
        </div>
        <div>
          <h1 className="abstractheading">Contact Support</h1>
        </div>
      </section>

      {/* section second of the abstract support */}
      <section className="abstractsupportsecond">
        {/* content part */}
        <div className="abstract-element">
          <div>
            <p className="color-header">
              Support hours are Monday-Friday 05:00-18:00 Pacific Time. We
              observe all U.S. holidays.
            </p>
            <p className="signin-support">
              Unable to sign in?
              <Link to="/submitrequestform">Reach us here</Link>
            </p>
          </div>

          {/* contact support */}
          <div className="contactsupport">
            <h2 id="#contactsupport">Contact support</h2>
            <div>
              <ol>
                <li>
                  While signed in to Abstract, select the Support icon.
                  <ul>
                    <li>
                      If you're in the Abstract web app, the Support icon is in
                      the lower left corner.
                    </li>
                    <li>
                      If you're in the Abstract Desktop app, the Supporticon is
                      in the upper right corner.
                    </li>
                  </ul>
                </li>
                <li>
                  Select <b>Contact Support.</b>
                </li>
                <li>
                  On the Contact Support page, choose the <b>Topic</b> you want
                  to contact Support about, write a <b>Subject</b> for your
                  message, and enter a <b>Description</b> of your issue.
                </li>
                <li>
                  If you have files you want to give Support, such as bug
                  reports or screenshots, click <b>Browse files...</b> and
                  choose them from your computer.
                </li>
                <li>
                  When you're done, click <b>Send to Support.</b>
                </li>
              </ol>
            </div>
          </div>

          {/* ask question about subscription and billings */}
          <div className="billing-details">
            <h2>Ask questions about subscriptions and billing</h2>
            <p className="color-header">
              Admins can manage and update billing information on behalf of
              their Organization directly from the web app, including adding
              more contributor seats, managing billing details, and locating
              invoices.
            </p>
            <p>
              For security purposes, Support can only assist with billing
              matters if you are an admin or can provide credit card information
              to verify your identity. If you want to use card information to
              verify your identity, you need to provide:
            </p>

            <ul>
              <li>The name on the credit card on file</li>
              <li>The last four digits of the card number</li>
              <li>The card expiration date</li>
              <li>
                A screenshot of the last charge that Abstract made to the card
              </li>
            </ul>
            <p>
              If you aren't an admin and can't provide the card information
              mentioned above, locate your admin within the web or desktop
              application. Have this person contact Support with your questions.
            </p>
          </div>

          {/* This is sales inquiry part */}
          <div className="salesinquiry">
            <h2>Make a sales inquiry</h2>
            <p>
              Are you a software reseller? Please{" "}
              <Link to="/getintouch">get in touch with our Sales Team.</Link>
            </p>
            <p>
              If you're part of an Enterprise plan and want to discuss an
              upcoming renewal, please contact your customer success manager
              directly.
            </p>
          </div>
        </div>

        {/* pointer part */}
        <div className="abstract-pointer">
          <div className="abstract-pointer-box">
            <Link style={linkcolor} onClick={changecolor}>Contact support </Link>
            <Link style={linkcolor} onClick={changecolor2}>Ask question about subscription and billing</Link>
            <Link style={linkcolor} onClick={changecolor2}>Make a sales inquiry</Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Submitrequest;
