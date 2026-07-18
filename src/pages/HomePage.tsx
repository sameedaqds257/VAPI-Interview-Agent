import { Link } from 'react-router-dom';
import { BrandHeader } from '../components/BrandHeader';

export function HomePage() {
  return (
    <div className="app app--home">
      <BrandHeader showAdminLink />
      <div className="yellow-strip">
        <p>Voice interviews · unique candidate links · powered for 365 Adventures hiring</p>
        <Link to="/admin" className="strip-cta">
          open admin
        </Link>
      </div>

      <main className="app-main app-main--home">
        <section className="home-stage">
          <span className="go-watermark" aria-hidden="true">
            GO!
          </span>
          <div className="home-copy">
            <div className="home-rule" aria-hidden="true" />
            <p className="home-kicker">Explore The</p>
            <h1 className="home-title">Adventurous Side Of Hiring</h1>
            <p className="home-lede">
              Candidates open a unique invite link and take a live voice interview in the browser.
              Recruiters create links from Admin.
            </p>
            <div className="cta-row">
              <Link to="/admin" className="btn btn-primary btn-inline">
                start inviting
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
