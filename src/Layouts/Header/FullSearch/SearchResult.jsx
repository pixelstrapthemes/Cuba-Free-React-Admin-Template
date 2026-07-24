import { Link } from "react-router-dom";
import SVG from "../../../CommonComponent/CommonSvgIcons";

export default function SearchResult({ results, isEmpty }) {
  return (
    <div className={`Typeahead-menu typeahead-menu-wrapper ${results.length > 0 ? "is-open" : ""}`} id="search-outer">
      <div>
        {results.length !== 0 &&
          results.map((item, index) => (
            <div className="ProfileCard u-cf" key={index}>
              <div className="ProfileCard-details">
                <div className="ProfileCard-realName">
                  <Link className="realname  w-100 d-flex justify-content-start gap-2" to={item.url}>
                    <SVG className="stroke-icon" iconId={`stroke-${item.icon}`} />
                    {item.title}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        {isEmpty && (
          <div className="tt-dataset tt-dataset-0">
            <div className="EmptyMessage">{"Oops!! There are no results found."}</div>
          </div>
        )}
      </div>
    </div>
  );
}
