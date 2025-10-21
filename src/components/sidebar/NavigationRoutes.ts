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
      name: 'dashboard',
      displayName: 'menu.dashboard',
      meta: {
        icon: 'dashboard',
      },
    },
        {
      name: 'Management',
      displayName: 'Management',
      meta: {
        icon: 'bar_chart',
      },
      children: [
        {
          name: 'customer',
          displayName: 'Customer',
        },
        {
          name: 'order',
          displayName: 'Order',
        },
        {
          name: 'activity',
          displayName: 'Activity',
        }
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
          name: 'employee',
          displayName: 'Employee',
        },
        {
          name: 'location_city',
          displayName: 'City',
        },
        {
          name: 'products',
          displayName: 'Products',
        }
        ,{
          name: 'activity_type',
          displayName: 'Activity Type',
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
