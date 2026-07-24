import React, { useState } from 'react';
import { Accordion, AccordionBody, AccordionHeader, AccordionItem, Card, CardBody, Col } from 'reactstrap';
import { P} from '../../../AbstractElements';
import OutlineAccordionList from './OutlineAccordionList';
import CommonHeaderWithPara from '../../../CommonComponent/CommonHeaderWithPara';
import { OutlineAccordionTitle, SimpleAccordionBodyPara, SimpleAccordionBodyText1, SimpleAccordionEmText, SimpleAccordionHeader1,} from '../../../Constant';
import { ChevronDownIcon } from '../../../CommonComponent/SvgIcons';

const OutlineAccordion = () => {
  const [open, setOpen] = useState('');
  const toggle = (id) => {
    if (open === id) {
      setOpen();
    } else {
      setOpen(id);
    }
  };
  return (
    <Col sm={12} xl={6}>
      <Card>
        <CommonHeaderWithPara heading={OutlineAccordionTitle} subTitle={<>make custom <code>{".accordion-wrapper"}</code> class use to bring border-left side.</>} />
        <CardBody>
          <div className='outline-accordion'>
            <Accordion className='dark-accordion' open={open} toggle={toggle}>
              <AccordionItem className='accordion-wrapper'>
                <AccordionHeader targetId='1'>
                  {SimpleAccordionHeader1}
                  <i className='svg-color'>
                    <ChevronDownIcon />
                  </i>
                </AccordionHeader>
                <AccordionBody accordionId='1'>
                  <P>
                    {SimpleAccordionBodyText1}
                    <em className='txt-danger'>{SimpleAccordionEmText}</em>
                    {SimpleAccordionBodyPara}
                  </P>
                </AccordionBody>
              </AccordionItem>
              <OutlineAccordionList />
            </Accordion>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};
export default OutlineAccordion;
