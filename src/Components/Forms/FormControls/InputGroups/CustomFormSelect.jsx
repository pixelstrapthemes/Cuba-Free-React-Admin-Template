import { Input } from "reactstrap";

export default function CustomFormSelect({inputId, options,title}) {
  return (
    <Input type="select"id={inputId}>
      <option defaultValue=''>{title}</option>
      {options.map((item,i)=>(
         <option key={i} value={i}>{item}</option>
      ))}
    </Input>
  );
}
