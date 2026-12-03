import { navigateTo } from "../lib/router";
import { ArrowLeft } from "./Icons";
import { Experience } from "./Experience";
import { InstagramFeed } from "./InstagramFeed";
import { Portfolio } from "./Portfolio";
import { Testimonials } from "./Testimonials";

/**
 * The dedicated collections page. Portfolio, Experience and client stories
 * live here instead of cluttering the main home page.
 */
export function Redirectional() {
  return (
    <>
      <div className="collections-bar">
        <div className="shell collections-bar__inner">
          <button
            type="button"
            className="collections-back"
            onClick={() => navigateTo("home")}
          >
            <ArrowLeft className="collections-back__icon" />
            Back to home
          </button>
          <span className="collections-bar__label">The Collections</span>
        </div>
      </div>
      <Experience />
      <Portfolio />
      <InstagramFeed />
      <Testimonials />
    </>
  );
}
