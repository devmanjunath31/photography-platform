import {
  IconAperture, IconCopy, IconLayoutDashboard, IconLogin, IconMoodHappy, IconTypography, IconUserPlus
} from '@tabler/icons';

import { uniqueId } from 'lodash';

const Menuitems = [
  {
    navlabel: true,
    subheader: 'Home',
  },

  // {
  //   id: uniqueId(),
  //   title: 'Dashboard',
  //   icon: IconLayoutDashboard,
  //   href: '/dashboard',
  // },
  {
    id: uniqueId(),
    title: 'Popular Images',
    icon: IconLayoutDashboard,
    href: '/images',
  },
  {
    id: uniqueId(),
    title: 'Service Given',
    icon: IconLayoutDashboard,
    href: '/service',
  },
  {
    id: uniqueId(),
    title: 'Other Service',
    icon: IconLayoutDashboard,
    href: '/other-service',
  },
  {
    id: uniqueId(),
    title: 'Client Album',
    icon: IconLayoutDashboard,
    href: '/album',
  },
  {
    id: uniqueId(),
    title: 'Client opinion',
    icon: IconLayoutDashboard,
    href: '/testomonials',
  },
  {
    id: uniqueId(),
    title: 'Emails',
    icon: IconLayoutDashboard,
    href: '/mails',
  },

  {
    id: uniqueId(),
    title: 'Sign Out',
    icon: IconLogin,
    href: '/auth/login',
  },

  // {
  //   navlabel: true,
  //   subheader: 'Utilities',
  // },
  // {
  //   id: uniqueId(),
  //   title: 'Typography',
  //   icon: IconTypography,
  //   href: '/ui/typography',
  // },
  // {
  //   id: uniqueId(),
  //   title: 'Shadow',
  //   icon: IconCopy,
  //   href: '/ui/shadow',
  // },
  // {
  //   navlabel: true,
  //   subheader: 'Auth',
  // },
  // {
  //   id: uniqueId(),
  //   title: 'Login',
  //   icon: IconLogin,
  //   href: '/auth/login',
  // },
  // {
  //   id: uniqueId(),
  //   title: 'Register',
  //   icon: IconUserPlus,
  //   href: '/auth/register',
  // },
  // {
  //   navlabel: true,
  //   subheader: 'Extra',
  // },
  // {
  //   id: uniqueId(),
  //   title: 'Icons',
  //   icon: IconMoodHappy,
  //   href: '/icons',
  // },
  // {
  //   id: uniqueId(),
  //   title: 'Sample Page',
  //   icon: IconAperture,
  //   href: '/sample-page',
  // },
];

export default Menuitems;
