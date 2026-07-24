import { useEffect } from 'react';
import { Input } from 'reactstrap';
import { LI, UL } from '../../../../../AbstractElements';
import { Back, Href } from '../../../../../Constant';
import { menuList } from '../../../../../Data/LayoutSidebarData/SidebarMenuList';
import ListMenu from './ListMenu';

const BackToBookmark = ({backToBookmark,setBookmarkItems,bookmarkItems,bookmarkList,setBookmarkList}) => {
  const handleSearch = (event) => {
    const searchKey = event.target.value.toLowerCase();
    if (searchKey !== "") {
      let icon;
      let suggestionArray = [];
      let updatedList = {};
      const deepSearchFun = (menuItem,searchKeyValue,mainTitle) => {
        if (menuItem.title.toLowerCase().includes(searchKeyValue) &&menuItem.url) {
          updatedList = { ...menuItem, mainTitle, icon };
          suggestionArray.push(updatedList);
        }
        if (!menuItem.menu) return;
        menuItem.menu.map((mainSubItem) => {
          if (menuItem.icon) {
            icon = menuItem.icon;
          }
          deepSearchFun(mainSubItem, searchKeyValue, mainTitle);
        });
      };
      menuList.map((mainItem) => {
        mainItem.menu.map((data) => {
          const mainTittle = data.title;
          deepSearchFun(data, searchKey, mainTittle);
        });
      });
      setBookmarkItems(suggestionArray);
    }
    if (searchKey === "") {
      setBookmarkItems([]);
    }
  };
  useEffect(() => {
    let suggestionArray = [];
    let updatedList = {};
    const getBookMarkList = (menuItem) => {
      if (menuItem.bookmark && menuItem.url) {
        updatedList = { ...menuItem };
        suggestionArray.push(updatedList);
      }
      if (!menuItem.menu) return;
      menuItem.menu.map((mainSubItem) => {
        getBookMarkList(mainSubItem);
      });
    };
    menuList.map((mainItem) => {
      mainItem.menu.map((data) => {
        getBookMarkList(data);
      });
    });
    setBookmarkList(suggestionArray);
  }, []);
   return (
     <div className='back'>
       <UL className='simple-list'>
         <LI>
           <div className='bookmark-dropdown flip-back-content'>
             <Input type='text' placeholder='search...' onChange={handleSearch} />
             <ListMenu bookmarkItems={bookmarkItems} setBookmarkItems= {setBookmarkItems} setBookmarkList={setBookmarkList} bookmarkList={bookmarkList}/>
           </div>
         </LI>
         <LI>
           <a className='f-w-700 d-block flip-back' onClick={backToBookmark} href={Href}>
             {Back}
           </a>
         </LI>
       </UL>
     </div>
   );
}
export default BackToBookmark;
