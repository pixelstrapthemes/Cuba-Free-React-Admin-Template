
export const menuList = [
  {
    title: 'General',
    menucontent: 'Dashboards,Widgets',
    menu: [
      {
        id: 1,
        title: 'Dashboards',
        badge: 8,
        badgeColor: 'badge-light-primary',
        icon: 'home',
        menu: [
          {
            title: 'Default',
            type: 'link',
            url: `${process.env.PUBLIC_URL}/dashboard/default`,
          },
        ],
      },
    ],
  },
  {
    title: 'Forms & Table',
    menucontent: 'Ready to use forms & tables',
    menu: [
      {
        title: 'Forms',
        id:17,
        icon: 'form',
        type: 'sub',
        active: false,
        menu: [
          {
            title: 'Form Controls',
            type: 'sub',
            menu: [
              {
                title: 'Form Validation',
                type: 'link',
                url: `${process.env.PUBLIC_URL}/forms/form-controls/form-validation`,
              },
              {
                title: 'Base Inputs',
                type: 'link',
                url: `${process.env.PUBLIC_URL}/forms/form-controls/base-input`,
              },
              {
                title: 'Checkbox & Radio',
                type: 'link',
                url: `${process.env.PUBLIC_URL}/forms/form-controls/radio-checkbox-control`,
              },
              {
                title: 'Input Groups',
                type: 'link',
                url: `${process.env.PUBLIC_URL}/forms/form-controls/input-group`,
              },
            ],
          },
        ],
      },
      {
        title: 'Tables',
        icon: 'table',
        id:18,
        type: 'sub',
        menu: [
          {
            title: 'Bootstrap Tables',
            type: "sub",
            menu: [
              {
                title: 'Basic Tables',
                type: "link",
                url: `${process.env.PUBLIC_URL}/table/bootstrap-tables/basic-table`,
              },
              {
                title: 'Table Components',
                type: "link",
                url: `${process.env.PUBLIC_URL}/table/bootstrap-tables/table-components`,
              },
            ],
          },
          {
            title: 'Data Tables',
            type: "sub",
            menu: [
              {
                title: 'Basic Init',
                type: "link",
                url: `${process.env.PUBLIC_URL}/table/data-tables/basic-init`,
              },
            ],
          },
        ],
      },
    ],
  },
  {
    title: 'Components',
    menucontent: 'UI Components & Elements',
    menu: [
      {
        title: 'Ui Kits',
        icon: 'ui-kits',
        id:19,
        type: 'sub',
        active: false,
        menu: [
          {
            title: 'Typography',
            type: "link",
            url: `${process.env.PUBLIC_URL}/components/ui-kits/typography`,
          },
          {
            title: 'Avatars',
            type: "link",
            url: `${process.env.PUBLIC_URL}/components/ui-kits/avatars`,
          },
          {
            title: 'Helper Classes',
            type: "link",
            url: `${process.env.PUBLIC_URL}/components/ui-kits/helper-classes`,
          },
          {
            title: 'Grid',
            type: "link",
            url: `${process.env.PUBLIC_URL}/components/ui-kits/grid`,
          },
          {
            title: 'Tag & pills',
            type: "link",
            url: `${process.env.PUBLIC_URL}/components/ui-kits/tag-pills`,
          },
          {
            title: 'Progress',
            type: "link",
            url: `${process.env.PUBLIC_URL}/components/ui-kits/progress-bar`,
          },
          {
            title: 'Modal',
            type: "link",
            url: `${process.env.PUBLIC_URL}/components/ui-kits/modal`,
          },
          {
            title: 'Alert',
            type: "link",
            url: `${process.env.PUBLIC_URL}/components/ui-kits/alert`,
          },
          {
            title: 'Popover',
            type: "link",
            url: `${process.env.PUBLIC_URL}/components/ui-kits/popover`,
          },
          {
            title: 'Tooltip',
            type: "link",
            url: `${process.env.PUBLIC_URL}/components/ui-kits/tooltip`,
          },
          {
            title: 'Dropdown',
            type: "link",
            url: `${process.env.PUBLIC_URL}/components/ui-kits/dropdown`,
          },
          {
            title: 'Accordion',
            type: "link",
            url: `${process.env.PUBLIC_URL}/components/ui-kits/accordion`,
          },
          {
            title: 'Tabs',
            type: "link",
            url: `${process.env.PUBLIC_URL}/components/ui-kits/tabs`,
          },
          {
            title: 'Lists',
            type: "link",
            url: `${process.env.PUBLIC_URL}/components/ui-kits/lists`,
          },
        ],
      },
      {
        title: 'Bonus Ui',
        icon: 'bonus-kit',
        id:20,
        type: 'sub',
        active: false,
        menu: [
          {
            title: 'Pagination',
            type: "link",
            url: `${process.env.PUBLIC_URL}/components/bonus-ui/pagination`,
          },
          {
            title: 'Breadcrumb',
            type: "link",
            url: `${process.env.PUBLIC_URL}/components/bonus-ui/breadcrumb`,
          },
          {
            title: 'Basic Card',
            type: "link",
            url: `${process.env.PUBLIC_URL}/components/bonus-ui/basic-card`,
          },
          {
            title: 'Creative Card',
            type: "link",
            url: `${process.env.PUBLIC_URL}/components/bonus-ui/creative-card`,
          },
        ],
      },
      {
        title: 'Icons',
        icon: 'icons',
        id:21,
        type: 'sub',
        active: false,
        menu: [
          {
            title: 'Flag icon',
            type: "link",
            url: `${process.env.PUBLIC_URL}/components/icons/flag-icon`,
          },
          {
            title: 'Fontawesome Icon',
            type: "link",
            url: `${process.env.PUBLIC_URL}/components/icons/font-awesome`,
          },
          {
            title: 'Ico Icon',
            type: "link",
            url: `${process.env.PUBLIC_URL}/components/icons/ico-icon`,
          },
          {
            title: 'Themify Icon',
            type: "link",
            url: `${process.env.PUBLIC_URL}/components/icons/themify-icon`,
          },
          {
            title: 'Feather Icon',
            type: "link",
            url: `${process.env.PUBLIC_URL}/components/icons/feather-icon`,
          },
          {
            title: 'Whether Icon',
            type: "link",
            url: `${process.env.PUBLIC_URL}/components/icons/whether-icon`,
          },
        ],
      },
      {
        title: 'Buttons',
        icon: 'button',
        id:22,
        type: 'sub',
        active: false,
        menu: [
          {
            title: 'Default Style',
            type: "link",
            url: `${process.env.PUBLIC_URL}/components/buttons/default`,
          },
          {
            title: 'Flat Style',
            type: "link",
            url: `${process.env.PUBLIC_URL}/components/buttons/flat`,
          },
          {
            title: 'Edge Style',
            type: "link",
            url: `${process.env.PUBLIC_URL}/components/buttons/edge`,
          },
          {
            title: 'Raised Style',
            type: "link",
            url: `${process.env.PUBLIC_URL}/components/buttons/raised`,
          },
          {
            title: 'Button Group',
            type: "link",
            url: `${process.env.PUBLIC_URL}/components/buttons/button-group`,
          },
        ],
      },
      {
        title: 'Charts',
        icon: 'charts',
        type: 'sub',
        id:23,
        active: false,
        menu: [
          {
            title: 'Apex Chart',
            type: "link",
            url: `${process.env.PUBLIC_URL}/components/charts/chart-apex`,
          },
        ],
      },
    ],
  },
  {
    title: 'Pages',
    menucontent: 'All necessary pages added',
    menu: [
      {
        id:24,
        title: 'Simple Page',
        url: `${process.env.PUBLIC_URL}/pages/simple-page`,
        icon: 'sample-page',
        badge2: true,
        active: false,
        type: "link",
      },
      {
        id:25,
        title: 'Others',
        icon: 'others',
        type: 'sub',
        menu: [
          {
            title: 'Error Page',
            type: 'sub',
            menu: [
              {
                title: 'Error 404',
                type: 'link',
                url: `${process.env.PUBLIC_URL}/others/error-page-404`,
              }
            ],
          },
          {
            title: 'Authentication',
            type: 'sub',
            menu: [
              {
                title: 'Login Simple',
                type: 'link',
                url: `${process.env.PUBLIC_URL}/auth/login`,
              },
              {
                title: 'Forget Password',
                type: 'link',
                url: `${process.env.PUBLIC_URL}/auth/forget-password`,
              },
              {
                title: 'Reset Password',
                type: 'link',
                url: `${process.env.PUBLIC_URL}/auth/reset-password`,
              }
            ],
          },
        ],
      },
    ],
  }
];
