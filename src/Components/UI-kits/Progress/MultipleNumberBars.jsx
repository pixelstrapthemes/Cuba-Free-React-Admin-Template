import React from 'react';
import { Row } from 'reactstrap';
import MultipleBars from './MultipleBars';
import NumberStepBars from './NumberStepBars';

const MultipleNumberBars = () => {
   return (
     <Row>
       <MultipleBars />
       <NumberStepBars />
     </Row>
   );
}
export default MultipleNumberBars;
