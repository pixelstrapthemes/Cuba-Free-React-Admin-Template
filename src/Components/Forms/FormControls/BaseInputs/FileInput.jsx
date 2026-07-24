import { Card, CardBody, Col, FormGroup, Input, Label } from "reactstrap";
import { DefaultFileText, DisabledFileText, FileInputParagraph1, FileInputTitle, FileTypeCodeText, Inputs, LargeFileText, MultipleFileText, SmallFileText, With } from "../../../../Constant";
import CommonHeaderWithPara from "../../../../CommonComponent/CommonHeaderWithPara";

export default function FileInput() {
  return (
    <Col md={6}>
      <Card>
        <CommonHeaderWithPara heading={FileInputTitle} subTitle={<>{FileInputParagraph1} <code>&lt;{Inputs}&gt;</code> {With} <code>{FileTypeCodeText}.</code></>}/>
        <CardBody>
          <FormGroup>
            <Label htmlFor="formFile">{DefaultFileText}</Label>
            <Input id="formFile" type="file" />
          </FormGroup>
          <FormGroup>
            <Label htmlFor="formFileMultiple">{MultipleFileText}</Label>
            <Input id="formFileMultiple" type="file" multiple/>
          </FormGroup>
          <FormGroup>
            <Label htmlFor="formFileDisabled">{DisabledFileText}</Label>
            <Input id="formFileDisabled" type="file" disabled/>
          </FormGroup>
          <FormGroup>
            <Label htmlFor="formFileSm">{SmallFileText}</Label>
            <Input bsSize='sm' id="formFileSm" type="file"/>
          </FormGroup>
          <div>
            <Label htmlFor="formFileLg">{LargeFileText}</Label>
            <Input bsSize='lg' id="formFileLg" type="file" />
          </div>
        </CardBody>
      </Card>
    </Col>
  );
}
