import React from 'react';
import { Cart, Checkout, GOTOYOURCART, Href, OrderTotal } from '../../../../Constant';
import {H6, LI, UL} from '../../../../AbstractElements';
import CartBody from './CartBody';
import { Link } from 'react-router-dom';

const CartHeader = () => {
  return (
    <div className='cart-dropdown onhover-show-div'>
      <H6 className='f-18 mb-0 dropdown-title'>{Cart}</H6>
      <UL className='simple-list'>
        <CartBody />
        <LI className='total'>
          <H6 className='mb-0'>
            {OrderTotal} :<span className='f-right'>{'$1000.00'}</span>
          </H6>
        </LI>
        <LI className='text-center'>
          <Link to={Href} className='d-block mb-3 view-cart f-w-700'>
            {GOTOYOURCART}
          </Link>
          <Link to={Href} className='btn btn-primary view-checkout'>
            {Checkout}
          </Link>
        </LI>
      </UL>
    </div>
  );
};
export default CartHeader;
