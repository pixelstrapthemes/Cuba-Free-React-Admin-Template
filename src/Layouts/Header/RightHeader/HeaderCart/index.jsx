import React from 'react';
import { Badges, LI} from '../../../../AbstractElements';
import CartHeader from './CartHeader';
import SVG from '../../../../CommonComponent/CommonSvgIcons';
const HeaderCart = () => {
   return (
     <LI className='cart-nav onhover-dropdown'>
       <div className='cart-box'>
         <SVG iconId='stroke-ecommerce' />
         <Badges className='rounded-pill' color='success'>{'2'}</Badges>
       </div>
       <CartHeader/>
     </LI>
   );
}
export default HeaderCart;
