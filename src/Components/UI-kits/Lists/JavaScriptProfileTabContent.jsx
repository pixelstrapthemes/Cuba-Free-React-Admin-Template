import { Image, LI, UL } from "../../../AbstractElements";
import { dynamicImage } from "../../../CommonComponent/CommonImage";
import { simpleProfileTabsData } from "../../../Data/UiKitsData/TabsData";

const JavaScriptProfileTabContent = () => {
  return (
    <div className="flex-space align-items-center list-light-dark contact-profile">
      <Image
        className="tab-img"
        src={`${dynamicImage(`avtar/3.jpg`)}`}
        alt="profile"
      />
      <UL className="simple-list d-flex flex-column gap-2">
        {simpleProfileTabsData.map((list) => (
          <LI key={list.id}>
            <strong>{list.strongText}</strong> {list.text}
          </LI>
        ))}
      </UL>
    </div>
  );
};
export default JavaScriptProfileTabContent;
