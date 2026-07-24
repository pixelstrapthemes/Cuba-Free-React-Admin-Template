import { Card, CardBody, Col, InputGroup, InputGroupText } from "reactstrap";
import { CustomFormsCodeText, CustomFormsParagraph1, CustomFormsParagraph2, CustomFormsTitle, FavoriteChocolatesTitle, FavoriteColorsTitle, FavoriteThemeTitle, Options, PixelstrapThemeTitle, Submit } from "../../../../Constant";
import CustomFormSelect from "./CustomFormSelect";
import { favoriteChocolatesData, favoriteColorsData, favoriteThemeData, pixelstrapThemeData } from "../../../../Data/FormsData/FormControlsData";
import { Btn } from "../../../../AbstractElements";
import CommonHeaderWithPara from "../../../../CommonComponent/CommonHeaderWithPara";

export default function CustomForms() {
  return (
    <Col md={6}>
      <Card>
        <CommonHeaderWithPara heading={CustomFormsTitle} subTitle={<>{CustomFormsParagraph1} <code>{CustomFormsCodeText}.</code> {CustomFormsParagraph2}</>}/>
        <CardBody className="common-flex main-custom-form">
          <InputGroup>
            <InputGroupText htmlFor="inputGroupSelect01">{Options}</InputGroupText>
            <CustomFormSelect inputId='inputGroupSelect01' title={PixelstrapThemeTitle} options={pixelstrapThemeData}/>
          </InputGroup>
          <InputGroup>
            <CustomFormSelect inputId='inputGroupSelect02' title={FavoriteColorsTitle} options={favoriteColorsData}/>
            <InputGroupText htmlFor="inputGroupSelect02">{Options}</InputGroupText>
          </InputGroup>
          <InputGroup>
            <Btn color='secondary' outline><i className="icofont icofont-credit-card"></i></Btn>
            <CustomFormSelect inputId='inputGroupSelect03' title={FavoriteChocolatesTitle} options={favoriteChocolatesData}/>
          </InputGroup>
          <InputGroup>
            <CustomFormSelect inputId='inputGroupSelect04' title={FavoriteThemeTitle} options={favoriteThemeData}/>
            <Btn color='secondary' outline>{Submit}</Btn>
          </InputGroup>
        </CardBody>
      </Card>
    </Col>
  );
}
