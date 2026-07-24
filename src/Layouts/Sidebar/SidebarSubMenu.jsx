import {useEffect} from 'react';
import {Link, useLocation} from 'react-router-dom';
import { ActiveNavLinkUrl } from '../../Utils/Helper/ActiveNavUrl';
import { LI, UL } from '../../AbstractElements';
import { Href } from '../../Constant';
import SVG from '../../CommonComponent/CommonSvgIcons';

const SidebarSubMenu = ({menu, isOpen, setIsOpen, level,pinedMenu,setPinedMenu}) => {
  const { pathname } = useLocation();
  const handlePined = (value) => {
    if(!pinedMenu.includes(value)){
      setPinedMenu(prevPinedMenu => [...prevPinedMenu,value])
    }else{
      setPinedMenu((prevPinedMenu) => prevPinedMenu.filter((item) => item !== value));
    }
  }
  function shouldSetActive({ item }) {
    var returnValue = false;
    if (item?.url === pathname) {returnValue = true;}
    if (!returnValue && item?.menu) {
    item?.menu.every((subItem) => {
    returnValue = shouldSetActive({ item: subItem });
    return !returnValue;
    });
    }return returnValue;
  }
  useEffect(() => {
    menu.forEach((item) => {
    let gotValue = shouldSetActive({ item });
    if (gotValue) {
    let temp = isOpen;
    temp[level] = item.title;
    setIsOpen(temp);
    }});
  }, []);
   return (
     <>
       {menu.map((item, i) => (
         <LI key={i} className={`${level === 0 ? 'sidebar-list' : ''} ${ pinedMenu && Array.isArray(pinedMenu) && pinedMenu.includes(item.title) ? 'pined' : ''} ${(item.menu ? item.menu.map((innerItem) => ActiveNavLinkUrl(innerItem.url)).includes(true) : ActiveNavLinkUrl(item.url)) || isOpen[level] === item.title ? 'active' : ''} `}>
           {level === 0 && <i className="fa fa-thumb-tack" onClick={()=>handlePined(item.title)}></i> } 
           <Link
             className={`${level === 0 ? 'sidebar-link sidebar-title' : ''} ${(item.menu ? item.menu.map((innerItem) => ActiveNavLinkUrl(innerItem.url)).includes(true) : ActiveNavLinkUrl(item.url)) || isOpen[level] === item.title ? 'active' : ''}`}
             to={item.url ? item.url : Href}
             onClick={() => {
               const temp = isOpen;
               temp[level] = temp[level] !== item.title && item.title;
               setIsOpen([...temp]);
             }}>
             {item.icon && <>
                <SVG className='stroke-icon' iconId={`stroke-${item.icon}`} />
                <SVG className='fill-icon' iconId={`fill-${item.icon}`} /> </>} 
                {level === 0 ? (<span className="lan-3">{item.title}</span>): item.title}
             {item.badge ? <label className={`badge ${item.badgeColor}`}>{item.badge}</label> : ''}
             {item.menu && (isOpen[level] === item.title ?
               <span className='according-menu'><i className="fa fa-angle-down" /></span> : <span className='according-menu'><i className="fa fa-angle-right" /></span>
             )}
           </Link>
           {item.menu && (
            <UL className={`${level / 2 === 0 ? 'sidebar-submenu' : 'nav-sub-childmenu submenu-content'} ${isOpen[level] === item.title ? 'd-block' : 'd-none'}`}>
              <SidebarSubMenu menu={item.menu} isOpen={isOpen} setIsOpen={setIsOpen} level={level + 1}/>
            </UL>)}
         </LI>
       ))}
     </>
   );
}
export default SidebarSubMenu;

