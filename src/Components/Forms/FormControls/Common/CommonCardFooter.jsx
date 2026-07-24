import { CardFooter } from "reactstrap";
import { Btn } from "../../../../AbstractElements";
import { Cancel, Submit } from "../../../../Constant";

export default function CommonCardFooter({footerClass, color1, btn2Class,btn1Class, color2}) {
  return (
    <CardFooter className={footerClass? footerClass:''}>
      <Btn color={color1} className={`m-r-15 ${btn1Class?btn1Class:''}`} type="submit">{Submit}</Btn>
      <Btn color={color2} className={btn2Class?btn2Class:''} type="reset">{Cancel}</Btn>
    </CardFooter>
  );
}
