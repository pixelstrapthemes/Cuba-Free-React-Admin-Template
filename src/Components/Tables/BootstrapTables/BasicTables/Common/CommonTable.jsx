import { Table } from "reactstrap";

export default function CommonTable({tableClass, strip,caption,size, hover,headClass,headRowClass,headData,children}) {
  return (
    <Table className={tableClass} striped={strip} hover={hover} size={size} responsive>
        {caption && <caption>{caption}</caption>}
        <thead className={headClass?headClass:''}>
        <tr className={headRowClass?headRowClass:''}>
            {headData.map((head)=>(
                <th key={head.id} scope="col">{head.head}</th>
            ))}
        </tr>
        </thead>
        <tbody>{children}</tbody>
    </Table>
  )
}
