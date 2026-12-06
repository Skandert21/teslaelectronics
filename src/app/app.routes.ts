import { Routes } from '@angular/router';

export const routes: Routes = [
	{
		path: '',
		loadComponent: () => import('./features/home/home.component').then((module) => module.HomeComponent),
		title: 'TeslaElectronics | Pedales para guitarra y bajo'
	},
	{
		path: 'shop',
		loadComponent: () => import('./features/shop/shop.component').then((module) => module.ShopComponent),
		title: 'Tienda | TeslaElectronics'
	},
	{
		path: 'pedal/:slug',
		loadComponent: () => import('./features/product-detail/product-detail.component').then((module) => module.ProductDetailComponent),
		title: 'Ficha de pedal | TeslaElectronics'
	},
	{
		path: 'cart',
		loadComponent: () => import('./features/cart-checkout/cart-checkout.component').then((module) => module.CartCheckoutComponent),
		title: 'Carrito | TeslaElectronics'
	},
	{
		path: 'account',
		loadComponent: () => import('./features/user-dashboard/user-dashboard.component').then((module) => module.UserDashboardComponent),
		title: 'Tu cuenta | TeslaElectronics'
	},
	{ path: '**', redirectTo: '' }
];
