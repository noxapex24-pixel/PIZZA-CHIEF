import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Navbar } from './components/navbar/navbar';
import { Hero } from './components/hero/hero';
import { ExploreCategories } from './components/explore-categories/explore-categories';
import { FeaturedMenu } from './components/featured-menu/featured-menu';
import { DedicatedMenu } from './components/dedicated-menu/dedicated-menu';
import { CmsAdmin } from './components/cms-admin/cms-admin';
import { SpecialPromotions } from './components/special-promotions/special-promotions';
import { HomeDelivery } from './components/home-delivery/home-delivery';
import { FoodGallery } from './components/food-gallery/food-gallery';
import { AboutSection } from './components/about-section/about-section';
import { CartDrawer } from './components/cart-drawer/cart-drawer';
import { OrderReceiptModal } from './components/order-receipt-modal/order-receipt-modal';
import { MobileBar } from './components/mobile-bar/mobile-bar';
import { Footer } from './components/footer/footer';
import { PizzaCustomizerModal } from './components/pizza-customizer-modal/pizza-customizer-modal';
import { NavigationService } from './services/navigation.service';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    Navbar,
    Hero,
    ExploreCategories,
    FeaturedMenu,
    DedicatedMenu,
    CmsAdmin,
    SpecialPromotions,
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
  navService = inject(NavigationService);
}
