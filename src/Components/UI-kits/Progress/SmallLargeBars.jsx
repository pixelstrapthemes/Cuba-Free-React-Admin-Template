import React from 'react';
import {Row } from 'reactstrap';
import SmallBars from './SmallBars';
import LargeBars from './LargeBars';

const SmallLargeBars = () => {
   return (
     <Row>
       <SmallBars />
       <LargeBars />
     </Row>
   );
}
export default SmallLargeBars;
