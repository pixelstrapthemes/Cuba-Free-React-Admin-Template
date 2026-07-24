import React, { useState } from 'react';
import { Card, CardBody, Col, Dropdown, DropdownItem, DropdownMenu, DropdownToggle } from 'reactstrap';
import CommonHeaderWithPara from '../../../CommonComponent/CommonHeaderWithPara';
import { Chart, General, Href, SplitDropdownTitle, Widgets } from '../../../Constant';
import { Btn } from '../../../AbstractElements';
import { splitDropdownData } from '../../../Data/UiKitsData/DropdownData';
import CommonDropdown from './CommonDropdown';

const SplitDropdown = () => {
   const [dropdown, setDropdown] = useState(false);
   const dropdownToggle = () => setDropdown(!dropdown);
   return (
     <Col sm={12} xl={12}>
       <Card>
         <CommonHeaderWithPara heading={SplitDropdownTitle} subTitle={<>When the <code>{".show"}</code> class starts, dropdown appears. And split the dropdown <code>{".dropdown-toggle-split."}</code>.</>} />
         <CardBody className='dropdown-basic me-0'>
           <div className='common-flex'>
             <div className='btn-group'>
               <Btn color='outline-primary'>{Widgets}</Btn>
               <Dropdown className='separated-btn' isOpen={dropdown} toggle={dropdownToggle}>
                 <DropdownToggle color='primary'><i className="icofont icofont-arrow-down"/></DropdownToggle>
                 <DropdownMenu className='dropdown-content'>
                   <DropdownItem href={Href}>{General}</DropdownItem>
                   <DropdownItem href={Href}>{Chart}</DropdownItem>
                 </DropdownMenu>
               </Dropdown>
             </div>
             {splitDropdownData.map((data) => (
               <CommonDropdown key={data.id} buttonColor={data.buttonColor} color={data.color} button={true} title={data.title} buttonText={<i className="icofont icofont-arrow-down"/>} menuClass='dropdown-content' dropdownClass='separated-btn' options={data.menuItems} />
             ))}
           </div>
         </CardBody>
       </Card>
     </Col>
   );
}
export default SplitDropdown;
