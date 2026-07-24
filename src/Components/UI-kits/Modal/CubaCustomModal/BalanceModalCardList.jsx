import { Badges, H5, LI, UL } from "../../../../AbstractElements";
import { balanceModalCardData } from "../../../../Data/UiKitsData/ModalData";

const BalanceModalCardList = () => {
  return (
    <UL className="simple-list flex-row">
      {balanceModalCardData.map((item) => (
        <LI key={item.id}>
          <div className={`balance-item ${item.color}`}>
            <div className="balance-icon-wrap">
              <div className="balance-icon">{item.icon}</div>
            </div>
            <div>
              <span className="f-12 f-light">{item.text} </span>
              <H5>{item.rate}</H5>
              <Badges color={`light-${item.color}`} className={`text-${item.color} rounded-pill`}>
                {item.percent}
              </Badges>
            </div>
          </div>
        </LI>
      ))}
    </UL>
  );
};
export default BalanceModalCardList;
