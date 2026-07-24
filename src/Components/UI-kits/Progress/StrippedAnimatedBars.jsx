import React from 'react';
import { Row } from 'reactstrap';
import StrippedBar from './StrippedBar';
import AnimatedBar from './AnimatedBar';

const StrippedAnimatedBars = () => {
   return (
     <Row>
       <StrippedBar />
       <AnimatedBar />
     </Row>
   );
}
export default StrippedAnimatedBars;
