import BasicCard from "../Pages/BonusUi/BasicCard/BasicCard";
import BreadCrumb from "../Pages/BonusUi/BreadCrumb.jsx/BreadCrumb";
import CreativeCard from "../Pages/BonusUi/CreativeCard/CreativeCard";
import Pagination from "../Pages/BonusUi/Pagination/Pagination";
import DefaultStyle from "../Pages/Buttons/DefaultStyle/DefaultStyle";
import EdgeButtons from "../Pages/Buttons/EdgeButtons/EdgeButtons";
import FlatButtons from "../Pages/Buttons/FlatButtons/FlatButtons";
import GroupButtons from "../Pages/Buttons/GroupButtons/GroupButtons";
import RaisedButtons from "../Pages/Buttons/RaisedButtons/RaisedButtons";
import ApexChart from "../Pages/Charts/ApexChart/ApexChart";
import Default from "../Pages/Dashboard/Default/Default";
import BaseInputs from "../Pages/Forms/FormControls/BaseInputs";
import CheckboxAndRadio from "../Pages/Forms/FormControls/CheckboxAndRadio";
import InputGroups from "../Pages/Forms/FormControls/InputGroups";
import ValidationForm from "../Pages/Forms/FormControls/ValidationForm";
import FeatherIcons from "../Pages/Icons/FeatherIcons/FeatherIcons";
import FlagIcons from "../Pages/Icons/FlagIcons/FlagIcons";
import FontAwesomeIcons from "../Pages/Icons/FontAwesomeIcons/FontAwesomeIcons";
import IcoIcon from "../Pages/Icons/IcoIcon/IcoIcon";
import ThemifyIcon from "../Pages/Icons/ThemifyIcon/ThemifyIcon";
import WhetherIcon from "../Pages/Icons/WhetherIcon/WhetherIcon";
import SamplePage from "../Pages/Pages/SamplePage";
import BootstrapBasicTables from "../Pages/Tables/BootstrapTables/BootstrapBasicTables";
import TableComponents from "../Pages/Tables/BootstrapTables/TableComponents";
import BasicInitTables from "../Pages/Tables/DataTables/BasicInitTables";
import Accordion from "../Pages/UiKits/Accordion/Accordion";
import Alert from "../Pages/UiKits/Alert/Alert";
import Avatars from "../Pages/UiKits/Avatars/Avatars";
import Dropdown from "../Pages/UiKits/Dropdown/Dropdown";
import Grid from "../Pages/UiKits/Grid/Grid";
import HelperClasses from "../Pages/UiKits/HelperClasses/HelperClasses";
import Lists from "../Pages/UiKits/Lists/Lists";
import Modal from "../Pages/UiKits/Modal/Modal";
import Popover from "../Pages/UiKits/Popover/Popover";
import Progress from "../Pages/UiKits/Progress/Progress";
import Tabs from "../Pages/UiKits/Tabs/Tabs";
import TagAndPills from "../Pages/UiKits/TagAndPills/TagAndPills";
import Tooltip from "../Pages/UiKits/Tooltip/Tooltip";
import Typography from "../Pages/UiKits/Typography/Typography";

export const routes = [
  { path: `${process.env.PUBLIC_URL}/dashboard/default`, element: <Default /> },
  { path: `${process.env.PUBLIC_URL}/components/ui-kits/typography`, element: <Typography /> },
  { path: `${process.env.PUBLIC_URL}/components/ui-kits/avatars`, element: <Avatars /> },
  { path: `${process.env.PUBLIC_URL}/components/ui-kits/helper-classes`, element: <HelperClasses /> },
  { path: `${process.env.PUBLIC_URL}/components/ui-kits/grid`, element: <Grid /> },
  { path: `${process.env.PUBLIC_URL}/components/ui-kits/tag-pills`, element: <TagAndPills /> },
  { path: `${process.env.PUBLIC_URL}/components/ui-kits/progress-bar`, element: <Progress /> },
  { path: `${process.env.PUBLIC_URL}/components/ui-kits/modal`, element: <Modal /> },
  { path: `${process.env.PUBLIC_URL}/components/ui-kits/alert`, element: <Alert /> },
  { path: `${process.env.PUBLIC_URL}/components/ui-kits/popover`, element: <Popover /> },
  { path: `${process.env.PUBLIC_URL}/components/ui-kits/tooltip`, element: <Tooltip /> },
  { path: `${process.env.PUBLIC_URL}/components/ui-kits/dropdown`, element: <Dropdown /> },
  { path: `${process.env.PUBLIC_URL}/components/ui-kits/accordion`, element: <Accordion /> },
  { path: `${process.env.PUBLIC_URL}/components/ui-kits/tabs`, element: <Tabs /> },
  { path: `${process.env.PUBLIC_URL}/components/ui-kits/lists`, element: <Lists /> },
  { path: `${process.env.PUBLIC_URL}/components/bonus-ui/pagination`, element: <Pagination /> },
  { path: `${process.env.PUBLIC_URL}/components/bonus-ui/breadcrumb`, element: <BreadCrumb /> },
  { path: `${process.env.PUBLIC_URL}/components/bonus-ui/basic-card`, element: <BasicCard /> },
  { path: `${process.env.PUBLIC_URL}/components/bonus-ui/creative-card`, element: <CreativeCard /> },
  { path: `${process.env.PUBLIC_URL}/components/icons/flag-icon`, element: <FlagIcons /> },
  { path: `${process.env.PUBLIC_URL}/components/icons/font-awesome`, element: <FontAwesomeIcons /> },
  { path: `${process.env.PUBLIC_URL}/components/icons/ico-icon`, element: <IcoIcon /> },
  { path: `${process.env.PUBLIC_URL}/components/icons/themify-icon`, element: <ThemifyIcon /> },
  { path: `${process.env.PUBLIC_URL}/components/icons/feather-icon`, element: <FeatherIcons /> },
  { path: `${process.env.PUBLIC_URL}/components/icons/whether-icon`, element: <WhetherIcon /> },
  { path: `${process.env.PUBLIC_URL}/components/buttons/default`, element: <DefaultStyle /> },
  { path: `${process.env.PUBLIC_URL}/components/buttons/edge`, element: <EdgeButtons /> },
  { path: `${process.env.PUBLIC_URL}/components/buttons/raised`, element: <RaisedButtons /> },
  { path: `${process.env.PUBLIC_URL}/components/buttons/flat`, element: <FlatButtons /> },
  { path: `${process.env.PUBLIC_URL}/components/buttons/button-group`, element: <GroupButtons /> },
  { path: `${process.env.PUBLIC_URL}/forms/form-controls/form-validation`, element: <ValidationForm /> },
  { path: `${process.env.PUBLIC_URL}/forms/form-controls/base-input`, element: <BaseInputs /> },
  { path: `${process.env.PUBLIC_URL}/forms/form-controls/radio-checkbox-control`, element: <CheckboxAndRadio /> },
  { path: `${process.env.PUBLIC_URL}/forms/form-controls/input-group`, element: <InputGroups /> },
  { path: `${process.env.PUBLIC_URL}/components/charts/chart-apex`, element: <ApexChart /> },
  { path: `${process.env.PUBLIC_URL}/table/data-tables/basic-init`, element: <BasicInitTables /> },
  { path: `${process.env.PUBLIC_URL}/table/bootstrap-tables/basic-table`, element: <BootstrapBasicTables /> },
  { path: `${process.env.PUBLIC_URL}/table/bootstrap-tables/table-components`, element: <TableComponents /> },
  { path: `${process.env.PUBLIC_URL}/pages/simple-page`, element: <SamplePage /> },
];