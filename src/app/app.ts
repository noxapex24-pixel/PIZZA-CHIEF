import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Navbar } from './components/navbar/navbar';
import { Hero } from './components/hero/hero';
import { SpecialPromotions } from './components/special-promotions/special-promotions';
import { PizzaSection } from './components/pizza-section/pizza-section';
import { DealsSection } from './components/deals-section/deals-section';
import { PlattersSection } from './components/platters-section/platters-section';
import { MenuSection } from './components/menu-section/menu-section';
import { BeveragesDesserts } from './components/beverages-desserts/beverages-desserts';
import { HomeDelivery } from './components/home-delivery/home-delivery';
import { FoodGallery } from './components/food-gallery/food-gallery';
import { AboutSection } from './components/about-section/about-section';
import { CartDrawer } from './components/cart-drawer/cart-drawer';
import { OrderReceiptModal } from './components/order-receipt-modal/order-receipt-modal';
import { MobileBar } from './components/mobile-bar/mobile-bar';
import { Footer } from './components/footer/footer';
import { PizzaCustomizerModal } from './components/pizza-customizer-modal/pizza-customizer-modal';
import { MenuItem } from './data/menu.data';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    Navbar,
    Hero,
    SpecialPromotions,
    PizzaSection,
    DealsSection,
    PlattersSection,
    MenuSection,
    BeveragesDesserts,
    HomeDelivery,
    FoodGallery,
    AboutSection,
    CartDrawer,
    OrderReceiptModal,
    MobileBar,
    Footer,
    PizzaCustomizerModal
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  isCustomizerOpen = signal<boolean>(false);
  pizzaToCustomize = signal<MenuItem | null>(null);

  openCustomizer(pizza: MenuItem) {
    this.pizzaToCustomize.set(pizza);
    this.isCustomizerOpen.set(true);
  }

  closeCustomizer() {
    this.isCustomizerOpen.set(false);
    this.pizzaToCustomize.set(null);
  }
}
