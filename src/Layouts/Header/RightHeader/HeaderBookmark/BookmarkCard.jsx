import { useState } from 'react';
import FrontBookmark from './FrontBookmark';
import BackToBookmark from './BackToBookmark';

const BookmarkCard = () => {
  const [bookMarkClass, setBookMarkClass] = useState(false);
  const [bookmarkList, setBookmarkList] = useState([]);
  const [bookmarkItems, setBookmarkItems] = useState([]);
  const bookmarkToggle = () => {
    setBookMarkClass(!bookMarkClass);
  };
  return (
    <div className='flip-card'>
      <div className={`flip-card-inner ${bookMarkClass ? 'flipped' : ''}`}>
        <FrontBookmark bookmarkList={bookmarkList} addnewbookmark={bookmarkToggle} />
        <BackToBookmark backToBookmark={bookmarkToggle} bookmarkItems={bookmarkItems} setBookmarkItems={setBookmarkItems}
            setBookmarkList={setBookmarkList} bookmarkList={bookmarkList} />
      </div>
    </div>
  );
};
export default BookmarkCard;
