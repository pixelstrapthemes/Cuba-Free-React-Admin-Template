import { Badges, H5, LI, UL } from "../../AbstractElements";
import { balanceBoxData } from "../../Data/WidgetsData/GeneralData";

export default function BalanceBoxList() {
  return (
    <UL className="simple-list flex-row">
      {balanceBoxData.map((item) => (
        <LI key={item.id}>
          <div className={`balance-item ${item.color}`}>
            <div className="balance-icon-wrap">
              <div className="balance-icon"> {item.icon} </div>
            </div>
            <div>
              <span className="f-12 f-light">{item.title}</span>
              <H5>{item.rate}{'K'}</H5>
              <Badges color={`light-${item.color}`} className={`text-${item.color} rounded-pill`}>
                {item.badgePercent}{'%'}
              </Badges>
            </div>
          </div>
        </LI>
      ))}
    </UL>
  );
}
