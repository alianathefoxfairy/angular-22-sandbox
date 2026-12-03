import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { PageNotFound } from './pages/page-not-found/page-not-found';
import { ProductDetails } from './pages/product-details/product-details';
import { authGuard } from './guards/auth-guard';
import { dashboardMatchGuard } from './guards/dashboard-match-guard';
import { Signal } from './pages/signal/signal';
import { Parent } from './pages/parent/parent';
import { OtherParent } from './pages/other-parent/other-parent';
import { SignalForms } from './pages/signal-forms/signal-forms';
import { Pipes } from './pages/pipes/pipes';
import { Lifecycle } from './pages/lifecycle/lifecycle';
import { PerformanceOptimization } from './pages/performance-optimization/performance-optimization';
import { DataExplorer } from './smart-data-explorer/pages/data-explorer/data-explorer';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'pages/performance',
        pathMatch: 'full',
    },
    {
        path: 'pages/login',
        component: Login 
    },
    {
        path: 'pages/register',
        component: Register
    },
    {
        path: 'pages/home',
        component: Home
    },
    {
        path: 'smart-data-explorer/pages/data-explorer',
        component: DataExplorer
    },
    {   
        path: 'pages/products',
        //component: Products
        // Lazy loading
        loadComponent: () => import('./pages/products/products').then(c => c.Products)
    },
    {
        path: 'product/:id',    //dynamic route parameter
        loadComponent: () => import('./pages/product-details/product-details').then(c => c.ProductDetails)
    },
    {
        path: 'pages/lifecycle',
        component: Lifecycle
    },
    {
        path: 'pages/signal',
        component: Signal 
    },
    {
        path: 'pages/signal-forms',
        component: SignalForms
    },
    {
        path: 'pages/pipes',
        component: Pipes
    },
    {
        path: 'pages/performance',
        component: PerformanceOptimization
    },
    {
        path: 'pages/parent',
        component: Parent 
    },
    {
        path: 'pages/other-parent',
        component: OtherParent 
    },
    {
        path: 'pages/about',
        // component: About
        // Lazy loading
        loadComponent: () => import('./pages/about/about').then(c => c.About)
    },
    {
        path: 'pages/contact',
        //component: Contact
        // Lazy loading
        loadComponent: () => import('./pages/contact/contact').then(c => c.Contact)
    },

    {
        path: 'pages/dashboard',
        //component: Dashboard,
        // canActivate: [authGuard],
        canMatch: [dashboardMatchGuard],
        loadChildren: () => 
            import('./pages/dashboard/dashboard.routes')
                .then(r => r.DASHBOARD_ROUTES)
    },
    {   //must always be last in the list
        path: '**',
        component: PageNotFound
    }
];
