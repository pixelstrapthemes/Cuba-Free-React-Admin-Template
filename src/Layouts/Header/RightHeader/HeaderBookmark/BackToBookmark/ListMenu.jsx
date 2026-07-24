import { useState } from "react";
import { Link } from "react-router-dom";
import { Href } from "../../../../../Constant";
import SVG from "../../../../../CommonComponent/CommonSvgIcons";

export default function ListMenu({ bookmarkItems, bookmarkList, setBookmarkList }) {
  const [isVisible] = useState(false);
  const handleBookmark = (event, items) => {
    const updatedList = [...bookmarkList];
    const foundIndex = updatedList.findIndex((bookmarkItem) => bookmarkItem.title === items.title);
    if (foundIndex === -1 && !items.bookmark) {
      items.bookmark = true;
      event.currentTarget.classList.add("starred");
      updatedList.push(items);
      setBookmarkList(updatedList);
    } else {
      event.currentTarget.classList.remove("starred");
      updatedList.splice(foundIndex, 1);
      setBookmarkList(updatedList);
      items.bookmark = false;
    }
  };
  return (
    <div className={`custom-scrollbar ${isVisible ? "Typeahead-menu filled-bookmark custom-scrollbar is-open" : ""}`}>
      {bookmarkItems.map((data, index) => (
        <div className="ProfileCard u-cf" key={index}>
          <div className="ProfileCard-details">
            <div className="ProfileCard-realName">
              <div className="left-bookmark-content">
                <SVG iconId={`stroke-${data.icon}`} />
                <Link to={data.url} className="realname">
                  {data.title}
                </Link>
              </div>
              <span className="pull-right">
                <a href={Href}>
                  <i className={`fa fa-star-o ${data.bookmark ? "starred" : ""} mt-1 icon-star`} onClick={(e) => handleBookmark(e, data)}></i>
                </a>
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
