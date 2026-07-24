import React from 'react';
import { H5, LI, UL } from '../../../../AbstractElements';
import { ProfileFollowerRate, ProfileFollowers, ProfileFollowing, ProfileFollowingRate, ProfilePosts, ProfilePostsRate } from '../../../../Constant';

const ProfileModalCardList = () => {
   return (
     <UL className='social-follow simple-list flex-row'>
       <LI>
         <H5 className='mb-0'>{ProfilePostsRate}</H5>
         <span className='f-light'>{ProfilePosts}</span>
       </LI>
       <LI>
         <H5 className='mb-0'>{ProfileFollowerRate}</H5>
         <span className='f-light'>{ProfileFollowers}</span>
       </LI>
       <LI>
         <H5 className='mb-0'>{ProfileFollowingRate}</H5>
         <span className='f-light'>{ProfileFollowing}</span>
       </LI>
     </UL>
   );
}
export default ProfileModalCardList;
