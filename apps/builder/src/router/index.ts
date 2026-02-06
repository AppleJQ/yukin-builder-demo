import { createRouter, createWebHistory } from 'vue-router'

import ActionsView from '../views/ActionsView.vue'
// browserHistory、hashHistory、memoryHistory
import AppView from '../views/AppView.vue'
import DsView from '../views/DsView.vue'
import LayoutView from '../views/LayoutView.vue'

const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: '/app',
            component: AppView,
            children: [
                {
                    path: 'dataSource',
                    name: 'dataSource',
                    component: DsView
                },
                {
                    path: 'layout',
                    name: 'layout',
                    component: LayoutView
                },
                {
                    path: 'actions',
                    name: 'actions',
                    component: ActionsView
                }
            ]
        }
    ]
})

export default router
