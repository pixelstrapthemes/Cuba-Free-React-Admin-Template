import { Fragment, useCallback, useState } from 'react';
import { Container, Row } from 'reactstrap';
import { Breadcrumbs } from '../../../AbstractElements';
import { IconsTitle, ThemifyIconTitle } from '../../../Constant';
import CommonThemifyIcon from './CommonThemifyIcon';
import { themifyIconData } from '../../../Data/Icon/ThemifyIconData';
import IconMarkUp from '../Common/IconMarkUp';

const ThemifyIconContainer = () => {
   const [iconTag, setIconTag] = useState('');
   const [icon, setIcon] = useState('');
   const [iconFClass, setIconFClass] = useState('');
   const callback = useCallback((tag) => {
     setIconTag({
       iconTag: '<i className="' + tag + '"></i>',
     });
     setIcon({
       icon: '' + tag + ' fa-2x',
     });
     setIconFClass({
       iconFClass: tag,
     });
   });
   return (
     <Fragment>
       <Breadcrumbs pageTitle={ThemifyIconTitle} parent={IconsTitle} title={ThemifyIconTitle} />
       <Container fluid>
         <Row>
           {themifyIconData.map((item, i) => (
             <CommonThemifyIcon key={i} title={item.title} iconType={item.data} parentCallback={callback} />
           ))}
         </Row>
       </Container>
       <IconMarkUp iconTag={iconTag} icon={icon} iconFClass={iconFClass} />
     </Fragment>
   );
}
export default ThemifyIconContainer;
