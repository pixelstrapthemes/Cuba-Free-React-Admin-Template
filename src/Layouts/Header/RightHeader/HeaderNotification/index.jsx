import React from 'react';
import NotificationDropdown from './NotificationDropdown';
import { Badges, H6, LI } from '../../../../AbstractElements';
import { Notifications } from '../../../../Constant';
import SVG from '../../../../CommonComponent/CommonSvgIcons';

const HeadNotifications = () => {
   return (
     <LI className='onhover-dropdown'>
       <div className='notification-box'>
         <SVG iconId='notification'/>
         <Badges className='rounded-pill'>{'4'}</Badges>
       </div>
       <div className='onhover-show-div notification-dropdown'>
         <H6 className='f-18 mb-0 dropdown-title'>{Notifications}</H6>
         <NotificationDropdown />
       </div>
     </LI>
   );
}

export default HeadNotifications;
