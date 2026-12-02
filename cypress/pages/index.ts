import { LoginPage } from './LoginPage';
import { InventoryPage } from './InventoryPage';
import { CartPage } from './CartPage';
import { CheckoutPage } from './CheckoutPage';

// One shared instance per page: step definitions import these, never `new` them
export const loginPage = new LoginPage();
export const inventoryPage = new InventoryPage();
export const cartPage = new CartPage();
export const checkoutPage = new CheckoutPage();
