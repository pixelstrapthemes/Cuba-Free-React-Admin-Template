import Slider from 'react-slick';
import { Col } from 'reactstrap';
import { H6, Image } from '../../../AbstractElements';
import { sliderOptions } from './SliderOptions';
import { Link } from 'react-router-dom';
import { dynamicImage } from '../../../CommonComponent/CommonImage';

const LeftHeader = () => {
 
  return (
    <Col className='left-header p-0' xxl={5} xl={6} lg={5} md={4} sm={3}>
      <Slider {...sliderOptions} className='notification-slider overflow-hidden m-0'>
        <div className='d-flex h-100'>
            <Image src={dynamicImage(`giftools.gif`)} alt='git' width={26} height={26} />
            <H6 className='mb-0 f-w-400'>
                <span className='font-primary'>{"Don't Miss Out!"}</span>
                <span className='f-light'>{'Out new update has been release.'}</span>
            </H6>
            <i className='icon-arrow-top-right f-light' />
        </div>
        <div className='d-flex h-100'>
            <Image src={dynamicImage('giftools.gif')} alt='git' width={26} height={26} />
            <H6 className='mb-0 f-w-400'>
                <span className='f-light'>{'Something you love is now on sale!'}</span>
            </H6>
            <Link className='ms-1' to='https://themeforest.net/user/pixelstrap/portfolio' target='_blank'>{'Buy now!'}</Link>
        </div>
      </Slider>
    </Col>
  );
};
export default LeftHeader;
