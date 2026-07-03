import { Routes } from '@angular/router';
import { authGuard } from './guards/auth-guard';
import { PATH } from './constants/path';


export const routes: Routes = [
    {
        path: PATH.login,
        loadComponent: () => import('./pages/login/login').then(m => m.Login),
    },
    {
        path: PATH.dashboard,
        loadComponent: () => import('./pages/dashboard/dashboard').then(m => m.Dashboard),
        canActivate: [authGuard],
        children: [
            {
                path: PATH.register,
                loadComponent: () => import('./pages/dashboard/register/register').then(m => m.Register)
            },
            {
                path: PATH.contracts,
                children:[
                    {  
                        path:'',
                        loadComponent: () => import('./pages/dashboard/contracts/contract-list/contract-list').then(m => m.ContractList),
                    },
                    {
                        path: PATH.create,
                        loadComponent: () => import('./pages/dashboard/contracts/contract-create/contract-create').then(m => m.ContractCreate)
                    },
                    {
                        path:PATH.id,
                        loadComponent: () => import('./pages/dashboard/contracts/contract-detail/contract-detail').then(m => m.ContractDetail),
                    },
                    {
                        path:`${PATH.id}/${PATH.update}`,
                        loadComponent: () => import('./pages/dashboard/contracts/contract-update/contract-update').then(m => m.ContractUpdate),
                    },
                    {
                        path: `${PATH.clientrevenues}/${PATH.create}/${PATH.id}`,
                        loadComponent: () => import('./pages/dashboard/clientRevenue/client-revenue-create/client-revenue-create').then(m => m.ClientRevenueCreate),
                    }
                ]

            },
            {
                path: PATH.clientrevenues,
                children:[
                    {
                        path:'',
                        loadComponent: () => import('./pages/dashboard/clientRevenue/client-revenue-list/client-revenue-list').then(m => m.ClientRevenueList),
                    },
                    {
                        path: PATH.create,
                        loadComponent: () => import('./pages/dashboard/clientRevenue/client-revenue-create/client-revenue-create').then(m => m.ClientRevenueCreate),
                    },
                    {
                        path: `${PATH.id}/${PATH.update}`,
                        loadComponent: () => import('./pages/dashboard/clientRevenue/client-revenue-update/client-revenue-update').then(m => m.ClientRevenueUpdate),
                    }
                ]
            },
            {
                path: '',
                redirectTo: PATH.contracts,
                pathMatch: 'full'
            }
            
            ]
    },
    {
        path:'**',
        redirectTo:PATH.login,
        pathMatch: 'full'
    }
];
