export interface INavigationRoute {
  name: string
  displayName: string
  meta: { icon: string }
  children?: INavigationRoute[]
}

export default {
  root: {
    name: '/',
    displayName: 'navigationRoutes.home',
  },
  routes: [
        {
      name: 'Management',
      displayName: 'CRM',
      meta: {
        icon: 'bar_chart',
      },
      children: [
                {
          name: 'leads',
          displayName: 'Leads'
        },
        {
          name: 'customer',
          displayName: 'Customer',
        },
        {
          name: 'report',
          displayName: 'Report',
        },
      ],
    },
    {
      name: 'Settings',
      displayName: 'Settings',
      meta: {
        icon: 'settings',
      },
      children: [
        {
          name: 'activity_type',
          displayName: 'Tasks',
        },
        {
          name: 'forms',
          displayName: 'Forms',
        },
        {
          name: 'location_city',
          displayName: 'City',
        }
      ],
    },
    {
      name: 'Roles/Permission',
      displayName: 'Roles & Permission',
      meta: {
        icon: 'credit_card',
      },
      children: [
        {
          name: 'users',
          displayName: 'Users',
        },
        {
          name: 'user_ro',
          displayName: 'Roles',
        },
        {
          name: 'user_per',
          displayName: 'Permission',
        }
      ],
    }
  ] as INavigationRoute[],
}
