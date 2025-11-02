import "./Home.css";
import { Link } from "react-router";

function Home() {
  const image1 =
    "https://help.goabstract.com/hc/theming_assets/01HZH4D4GACXWCRKK6JHQ730XD";
  const image2 =
    "https://help.goabstract.com/hc/theming_assets/01HZH4D45NKFCN3388ZCBJB878";

  const image3 =
    "https://help.goabstract.com/hc/theming_assets/01HZH4D3M8CRR0C2V5GREVR6HK";

  const image4 =
    "https://help.goabstract.com/hc/theming_assets/01HZH4D38K1S1M9WKWSQZE62YE";

  const image5 =
    "https://help.goabstract.com/hc/theming_assets/01HZH4D3S3QY5190TZE3H8ZSVK";

  const image6 =
    "https://help.goabstract.com/hc/theming_assets/01HZH4D3G4S2K93BN3WJPT8600";

  return (
    <main>
      {/* section one start */}
      <section className="section-one">
        <h1>How can we help?</h1>
        <input type="search" placeholder="search" />
      </section>

      {/* section two  start*/}

      {/* first element */}
      <section className="Section-two">
        <div className="content-element">
          <div>
            <Link>
              <img src={image1} alt="image1" width={60} />
            </Link>
          </div>
          <div className="inner-design">
            <h2>Using Abstract</h2>
            <p>
              Abstract lets you manage, version, and document your designs in
              one place.
            </p>
            <Link to="/usingabstract">Learn more &rarr;</Link>
          </div>
        </div>

        {/* second element */}
        <div className="content-element">
          <div>
            <Link>
              <img src={image2} alt="image1" width={60} />
            </Link>
          </div>
          <div className="inner-design">
            <h2>Manage your account</h2>
            <p>
              Configure your account settings, such as your email, profile
              details, and password.
            </p>
            <Link to="/usingabstract">Learn more &rarr;</Link>
          </div>
        </div>

        {/* third element  */}
        <div className="content-element">
          <div>
            <Link>
              <img src={image3} alt="image1" width={60} />
            </Link>
          </div>
          <div className="inner-design">
            <h2>Manage organizations, teams, and projects</h2>
            <p>
              Use Abstract organizations, teams, and projects to organize your
              people and your work.
            </p>
            <Link to="/usingabstract">Learn more &rarr;</Link>
          </div>
        </div>

        {/* fourth element  */}
        <div className="content-element">
          <div>
            <Link>
              <img src={image4} alt="image1" width={60} />
            </Link>
          </div>
          <div className="inner-design">
            <h2>Manage billing</h2>
            <p>
              Change subscriptions and payment details.Which helps to company to
              grow faster.
            </p>
            <Link to="/usingabstract">Learn more &rarr;</Link>
          </div>
        </div>

        {/* fifth element  */}
        <div className="content-element">
          <div>
            <Link>
              <img src={image5} alt="image1" width={60} />
            </Link>
          </div>
          <div className="inner-design">
            <h2>Authenticate to Abstract</h2>
            <p>
              Set up and configure SSO, SCIM, and Just-in-Time provisioning.
            </p>
            <Link to="/usingabstract">Learn more &rarr;</Link>
          </div>
        </div>

        {/* sixth element  */}
        <div className="content-element">
          <div>
            <Link>
              <img src={image6} alt="image1" width={60} />
            </Link>
          </div>
          <div className="inner-design">
            <h2>Abstract support</h2>
            <p>
              Get in touch with human. Which can helps the technology to grow
              faster.
            </p>
            <Link to="/usingabstract">Learn more &rarr;</Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;
