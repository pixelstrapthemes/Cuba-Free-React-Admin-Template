import React from 'react';
import { CopyToClipboard } from 'react-copy-to-clipboard';
import { toast } from 'react-toastify';
import { Container, Row, FormGroup, Label, Input } from 'reactstrap';
import { Class, CopyText, Markup } from '../../../Constant';
import { Btn } from '../../../AbstractElements';
import * as featherIcons from 'feather-icons';

const IconMarkUp = ({ icon, iconTag, iconFClass }) => {
  const closeIconContainer = () => {
    document.getElementsByClassName('icon-hover-bottom')[0].style.display = 'none';
  };
  if (iconTag !== '' && icon !== '') {
    document.getElementsByClassName('icon-hover-bottom')[0].style.display = 'block';
  }
  const buttonClick = ()=>{
      toast.success('Code Copied to clipboard !', {
      position: toast.POSITION.BOTTOM_RIGHT,
    });
  }
  return (
    <div className='icon-hover-bottom p-fixed fa-fa-icon-show-div'>
      <Container fluid={true}>
        <Row>
          <div className='icon-popup'>
            <div className='close-icon' onClick={() => closeIconContainer()}>
              <i className='icofont icofont-close'></i>
            </div>
            <div className='icon-first'>{icon.feathericon ? <div dangerouslySetInnerHTML={{__html:featherIcons.icons[icon.feathericon].toSvg(icon.feathericon)}}/> : <i id='icon_main' className={icon.icon}></i>}</div>
            <div className='icon-class'>
              <Label className='icon-title'>{Class}</Label>
              <span id='fclass1'>{iconFClass.iconFClass}</span>
            </div>
            <div className='icon-last icon-last'>
              <Label className='icon-title'>{Markup}</Label>
              <div className='form-inline'>
                <FormGroup className='form-group'>
                  <Input type='text' className='inp-val form-control m-r-10' defaultValue={iconTag.iconTag} id='input_copy' />
                  <CopyToClipboard text={iconTag.iconTag}>
                    <Btn color='primary' className='notification' onClick={buttonClick}>{CopyText}</Btn>
                  </CopyToClipboard>
                </FormGroup>
              </div>
            </div>
          </div>
        </Row>
      </Container>
    </div>
  );
};
export default IconMarkUp;
