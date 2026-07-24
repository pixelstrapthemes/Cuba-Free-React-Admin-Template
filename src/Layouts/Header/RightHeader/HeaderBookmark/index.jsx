import BookmarkCard from './BookmarkCard';
import { LI } from '../../../../AbstractElements';
import SVG from '../../../../CommonComponent/CommonSvgIcons';

const BookmarkHeader = () => {
   return (
     <LI className='onhover-dropdown'>
       <SVG iconId='star'/>
       <div className='onhover-show-div bookmark-flip'>
         <BookmarkCard />
       </div>
     </LI>
   );
}
export default BookmarkHeader;
