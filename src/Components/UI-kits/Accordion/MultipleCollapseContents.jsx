import { Card, CardBody, Col, Collapse, Row } from "reactstrap";
import { TogglePara1, TogglePara2 } from "../../../Constant";

const MultipleCollapseContents = ({open, open2}) => {
   return (
     <Row>
       <Col xl={6}>
         <Collapse className='multi-collapse dark-accordion' isOpen={open} id='collapse1'>
           <Card className='mt-3 mb-0 collapse-wrapper accordion-light-primary'>
             <CardBody>{TogglePara1}</CardBody>
           </Card>
         </Collapse>
       </Col>
       <Col xl={6}>
         <Collapse className='multi-collapse dark-accordion' isOpen={open2} id='collapse2'>
           <Card className='mt-3 mb-0 collapse-wrapper accordion-light-warning'>
             <CardBody>{TogglePara2}</CardBody>
           </Card>
         </Collapse>
       </Col>
     </Row>
   );
}
export default MultipleCollapseContents;
