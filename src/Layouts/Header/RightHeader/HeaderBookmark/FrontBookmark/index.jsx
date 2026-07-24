import { AddNewBookmark, Bookmark, Href } from "../../../../../Constant";
import { H6, LI, UL } from "../../../../../AbstractElements";
import BookmarkList from "./BookmarkList";

export default function FrontBookmark({ addnewbookmark, bookmarkList }) {
  return (
    <div className="front">
      <H6 className="f-18 mb-0 dropdown-title"> {Bookmark} </H6>
      <UL className="bookmark-dropdown simple-list">
        <LI className="custom-scrollbar">
          <BookmarkList bookmarkList={bookmarkList} />
        </LI>
        <LI className="text-center">
          <a className="flip-btn f-w-700" onClick={addnewbookmark} href={Href}>
            {AddNewBookmark}
          </a>
        </LI>
      </UL>
    </div>
  );
}
