import { Col, Row } from 'reactstrap';
import { widgetChartData } from '../../../Data/DashboardsData/DefaultData';
import WidgetChartCards from '../../../CommonComponent/WidgetChartCards';

const WidgetChart = () => {
  return (
      <Col className='box-col-6' xxl='auto' xl={12} sm={6}>
        <Row>
          {widgetChartData.map((data, i) => (
            <Col className='box-col-12' xxl={12} xl={6} key={i}>
              <WidgetChartCards data={data}/>
            </Col>
          ))}
        </Row>
      </Col>
  );
};
export default WidgetChart;
