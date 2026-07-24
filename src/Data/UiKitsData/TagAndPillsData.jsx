import {
  ActivityIcon,
  AlertTriangleIcon,
  AwardIcon,
  BellIcon,
  GitHubIcon,
  HeadphonesIcon,
  HeartIcon,
  LinkIcon,
  MailIcon,
  MusicIcon,
  SettingIcon,
} from "../../CommonComponent/SvgIcons";

export const variationsData = [
  {
    id: 2,
    text: "Secondary",
    badgeClass: "secondary",
    icon: <HeadphonesIcon />,
  },
  { id: 3, text: "Success", badgeClass: "success", icon: <LinkIcon /> },
  { id: 4, text: "Info", badgeClass: "info", icon: <GitHubIcon /> },
  {
    id: 5,
    text: "Warning",
    badgeClass: "warning",
    textClass: "text-dark",
    icon: <AwardIcon />,
  },
  { id: 6, text: "Danger", badgeClass: "danger", icon: <ActivityIcon /> },
  {
    id: 7,
    text: "Light",
    badgeClass: " badge-light ",
    textClass: "text-dark",
    icon: <HeartIcon />,
  },
  {
    id: 8,
    text: "Dark",
    badgeClass: "dark",
    tagClass: "tag-pills-sm-mb",
    icon: <MailIcon />,
  },
];

export const badgesButtonsData = [
  {
    id: 1,
    text: "Notifications",
    buttonClass: "secondary",
    icon: <BellIcon />,
  },
  {
    id: 2,
    text: "Update available",
    buttonClass: "success",
    icon: <SettingIcon />,
  },
  { id: 3, text: "Playing Now", buttonClass: "info", icon: <MusicIcon /> },
  {
    id: 4,
    text: "1.2 GB Used",
    buttonClass: "warning",
    icon: <AlertTriangleIcon />,
  },
];
