import React from 'react';
import { Btn, H6, Image, LI, UL } from '../../../../AbstractElements';
import { dynamicImage } from '../../../../CommonComponent/CommonImage';
import { Cancel, ConnectNewAccount, ToggleModalBodyHead } from '../../../../Constant';

const ToggleModal1 = ({ toggleModal1, toggleModal2 }) => {
  return (
    <div className='modal-toggle-wrapper'>
      <UL className='modal-img simple-list flex-row'>
        <LI>
          <Image src={`${dynamicImage(`gif/whatapp.gif`)}`} alt='whatsapp' />
        </LI>
        <LI>
          <Image src={`${dynamicImage(`gif/instagram.gif`)}`} alt='instagram' />
        </LI>
        <LI>
          <Image src={`${dynamicImage(`gif/facebook.gif`)}`} alt='facebook' />
        </LI>
      </UL>
      <H6>{ToggleModalBodyHead}</H6>
      <Btn color='dark' className='rounded-pill w-100 mt-4' onClick={toggleModal2}>
        {ConnectNewAccount}
      </Btn>
      <Btn color='default' className='rounded-pill w-100 pb-0 dark-toggle-btn' onClick={toggleModal1}>
        {Cancel}
      </Btn>
    </div>
  );
};
export default ToggleModal1;
