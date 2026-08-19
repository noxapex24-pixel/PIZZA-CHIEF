import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { CartService } from '../../services/cart.service';
import { NavigationService } from '../../services/navigation.service';
import { CmsAuthService } from '../../services/cms-auth.service';
import { BRANCH_LOCATIONS, FastFoodCategoryKey } from '../../data/menu.data';

@Component({
  selector: 'app-navbar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, MatIconModule],
  template: `
    <header class="sticky top-0 z-50 w-full bg-[#151515]/95 backdrop-blur-md border-b border-[#D9B45B]/20 transition-all text-white">
      <!-- Top Announcement & Contact Bar -->
      <div class="bg-[#0f0f0f] text-neutral-300 text-xs py-2 px-4 border-b border-white/5">
        <div class="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          
          <!-- Left: Phone number & timing -->
          <div class="flex items-center gap-4 text-[11px] tracking-wide">
            <a
              id="branch-phone-top"
              [href]="'tel:' + cartService.selectedBranch().phones[0].replace(' ', '')"
              class="flex items-center gap-1.5 text-[#FFF9EE] hover:text-[#F5B51B] transition-colors font-medium"
            >
              <mat-icon class="text-[#F5B51B] text-[14px]! w-[14px]! h-[14px]!">call</mat-icon>
              <span>{{ cartService.selectedBranch().phones[0] }}</span>
            </a>
            <span class="hidden md:inline text-neutral-600">|</span>
            <div class="hidden sm:flex items-center gap-1.5 text-neutral-300">
              <mat-icon class="text-[#D9B45B] text-[14px]! w-[14px]! h-[14px]!">schedule</mat-icon>
              <span>Open Daily: 12:00 PM – 02:00 AM</span>
            </div>
          </div>

          <!-- Right: Branch Selector & Admin Portal Trigger -->
          <div class="flex items-center gap-3 text-[11px]">
            <div class="flex items-center gap-1.5 bg-[#292929] px-2.5 py-1 rounded-sm border border-white/10">
              <mat-icon class="text-[#F5B51B] text-[14px]! w-[14px]! h-[14px]!">place</mat-icon>
              <span class="text-neutral-400 text-[10px] uppercase font-semibold hidden md:inline">Branch:</span>
              <select
                id="branch-select-header"
                [value]="cartService.selectedBranchId()"
                (change)="onBranchChange($event)"
                class="bg-transparent text-[#F5B51B] font-semibold text-xs focus:outline-hidden cursor-pointer"
              >
                @for (branch of branches; track branch.id) {
                  <option [value]="branch.id" class="bg-[#151515] text-white">{{ branch.name }}</option>
                }
              </select>
            </div>

            <!-- Discreet Staff CMS Portal Button -->
            <button
              id="top-admin-cms-btn"
              type="button"
              (click)="navService.openCms()"
              [class]="navService.currentView() === 'cms' ? 'bg-[#C91824] text-white' : 'bg-[#292929] text-neutral-300 hover:text-[#F5B51B] hover:border-[#F5B51B]/40'"
              class="inline-flex items-center gap-1 px-2.5 py-1 rounded-xs border border-white/10 text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
              title="Restaurant Menu & Price CMS (Staff Login)"
            >
              <mat-icon class="text-[13px]! text-[#F5B51B]">admin_panel_settings</mat-icon>
              <span>{{ cmsAuth.isAuthenticated() ? 'CMS Active' : 'Staff CMS' }}</span>
            </button>
            
            <span class="hidden lg:inline-flex items-center gap-1 text-[#F5B51B] text-[10px] font-bold uppercase tracking-wider">
              <span class="w-2 h-2 rounded-full bg-[#F5B51B] animate-pulse"></span>
              Fast Delivery 30-45m
            </span>
          </div>

        </div>
      </div>

      <!-- Main Navigation -->
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-20">
          
          <!-- Logo Brand -->
          <button
            type="button"
            (click)="navService.goToHome()"
            class="flex items-center gap-3 group focus:outline-hidden cursor-pointer text-left"
          >
            <div class="w-11 h-11 rounded-full bg-[#C91824] border border-[#F5B51B]/50 flex items-center justify-center text-[#FFF9EE] shadow-lg group-hover:scale-105 transition-transform">
              <mat-icon class="text-[24px]! w-[24px]! h-[24px]! text-[#FFF9EE]">local_pizza</mat-icon>
            </div>
            
            <div class="flex flex-col">
              <span class="text-2xl font-bold font-serif text-white tracking-wider group-hover:text-[#F5B51B] transition-colors uppercase">
                Pizza Chef
              </span>
              <span class="font-cursive text-[#D9B45B] text-sm tracking-wide -mt-1">
                every bite yummy!
              </span>
            </div>
          </button>

          <!-- Desktop Navigation Links -->
          <nav class="hidden lg:flex items-center gap-5 xl:gap-7 text-xs xl:text-sm font-semibold tracking-wide">
            <button
              type="button"
              (click)="navService.goToHome()"
              [class]="navService.currentView() === 'home' ? 'text-[#F5B51B] border-b-2 border-[#C91824]' : 'text-[#FFF9EE] hover:text-[#F5B51B]'"
              class="py-2 transition-colors cursor-pointer"
            >
              Home
            </button>

            <!-- Prominent Explore Menu Nav Button -->
            <button
              type="button"
              (click)="navService.openMenu('all')"
              [class]="navService.currentView() === 'menu' && navService.activeCategory() === 'all' ? 'bg-[#C91824] text-white shadow-xs' : 'bg-[#292929] text-[#F5B51B] hover:bg-[#C91824] hover:text-white border border-[#F5B51B]/30'"
              class="px-3.5 py-1.5 rounded-xs uppercase tracking-wider text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5"
            >
              <mat-icon class="text-[16px]!">restaurant_menu</mat-icon>
              <span>Explore Menu</span>
            </button>

            <button
              type="button"
              (click)="openCategory('burgers')"
              [class]="navService.currentView() === 'menu' && navService.activeCategory() === 'burgers' ? 'text-[#F5B51B] border-b-2 border-[#C91824]' : 'text-neutral-300 hover:text-[#F5B51B]'"
              class="py-2 transition-colors cursor-pointer"
            >
              Burgers
            </button>

            <button
              type="button"
              (click)="openCategory('pizza')"
              [class]="navService.currentView() === 'menu' && navService.activeCategory() === 'pizza' ? 'text-[#F5B51B] border-b-2 border-[#C91824]' : 'text-neutral-300 hover:text-[#F5B51B]'"
              class="py-2 transition-colors cursor-pointer"
            >
              Pizzas
            </button>

            <button
              type="button"
              (click)="openCategory('chicken')"
              [class]="navService.currentView() === 'menu' && navService.activeCategory() === 'chicken' ? 'text-[#F5B51B] border-b-2 border-[#C91824]' : 'text-neutral-300 hover:text-[#F5B51B]'"
              class="py-2 transition-colors cursor-pointer"
            >
              Chicken
            </button>

            <button
              type="button"
              (click)="openCategory('deals')"
              [class]="navService.currentView() === 'menu' && navService.activeCategory() === 'deals' ? 'text-[#F5B51B] border-b-2 border-[#C91824]' : 'text-neutral-300 hover:text-[#F5B51B]'"
              class="py-2 transition-colors cursor-pointer flex items-center gap-1"
            >
              <mat-icon class="text-[#F5B51B] text-[16px]!">stars</mat-icon>
              <span>Deals</span>
            </button>

            <button
              type="button"
              (click)="navService.goToHome('locations')"
              class="text-neutral-300 hover:text-[#F5B51B] py-2 transition-colors cursor-pointer"
            >
              Branches
            </button>

            <button
              type="button"
              (click)="navService.goToHome('about')"
              class="text-neutral-300 hover:text-[#F5B51B] py-2 transition-colors cursor-pointer"
            >
              About
            </button>
          </nav>

          <!-- Right Action Controls -->
          <div class="flex items-center gap-3.5">
            
            <!-- Quick Search Jump -->
            <button
              id="search-jump-btn"
              type="button"
              (click)="navService.openMenu('all')"
              class="p-2 text-neutral-300 hover:text-[#F5B51B] transition-colors cursor-pointer"
              title="Search Menu"
            >
              <mat-icon class="text-[22px]!">search</mat-icon>
            </button>

            <!-- Cart Trigger Button -->
            <button
              id="header-cart-btn"
              type="button"
              (click)="cartService.openDrawer()"
              class="relative flex items-center gap-2 bg-[#292929] hover:bg-[#333333] text-[#FFF9EE] px-3.5 py-2 text-xs font-semibold rounded-sm border border-white/15 transition-all focus:outline-hidden cursor-pointer"
              aria-label="View Cart"
            >
              <mat-icon class="text-[#F5B51B] text-[18px]!">shopping_cart</mat-icon>
              <span class="hidden sm:inline">Cart</span>
              @if (cartService.totalItemsCount() > 0) {
                <span class="bg-[#C91824] text-white text-[10px] font-black px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
                  {{ cartService.totalItemsCount() }}
                </span>
                <span class="hidden md:inline text-xs font-bold text-[#F5B51B]">
                  Rs. {{ cartService.subtotal() }}
                </span>
              }
            </button>

            <!-- Order Online Primary Button (Pizza Chef Red) -->
            <button
              id="header-order-now-btn"
              type="button"
              (click)="navService.openMenu('all')"
              class="hidden sm:inline-flex items-center gap-2 bg-[#C91824] hover:bg-[#7F1018] text-white font-bold text-xs uppercase tracking-widest px-5 py-2.5 rounded-sm shadow-md transition-all cursor-pointer"
            >
              <span>Explore Menu</span>
            </button>

            <!-- Mobile Hamburger Button -->
            <button
              id="mobile-menu-toggle-btn"
              type="button"
              (click)="mobileMenuOpen.set(!mobileMenuOpen())"
              class="lg:hidden p-2 text-white border border-white/20 rounded-sm transition-colors focus:outline-hidden cursor-pointer"
              aria-label="Toggle Navigation Menu"
            >
              <mat-icon class="text-[24px]!">{{ mobileMenuOpen() ? 'close' : 'menu' }}</mat-icon>
            </button>
          </div>
        </div>
      </div>

      <!-- Mobile Navigation Drawer -->
      @if (mobileMenuOpen()) {
        <div class="lg:hidden border-t border-white/10 bg-[#151515] px-4 pt-3 pb-6 space-y-2 animate-fadeIn text-white">
          <div class="grid grid-cols-2 gap-2 pb-3 border-b border-white/10 text-sm">
            <button
              type="button"
              (click)="navService.goToHome(); mobileMenuOpen.set(false)"
              class="p-2.5 rounded-sm font-medium text-neutral-200 hover:bg-[#292929] hover:text-[#F5B51B] flex items-center gap-2 text-left cursor-pointer"
            >
              <mat-icon class="text-[#F5B51B] text-[18px]!">home</mat-icon> Home
            </button>

            <button
              type="button"
              (click)="navService.openMenu('all'); mobileMenuOpen.set(false)"
              class="p-2.5 rounded-sm font-bold text-[#F5B51B] bg-[#292929] hover:bg-[#C91824] hover:text-white flex items-center gap-2 text-left cursor-pointer border border-[#F5B51B]/30"
            >
              <mat-icon class="text-[#F5B51B] text-[18px]!">restaurant_menu</mat-icon> Explore Menu
            </button>

            <button
              type="button"
              (click)="openCategory('burgers'); mobileMenuOpen.set(false)"
              class="p-2.5 rounded-sm font-medium text-neutral-200 hover:bg-[#292929] hover:text-[#F5B51B] flex items-center gap-2 text-left cursor-pointer"
            >
              <mat-icon class="text-[#F5B51B] text-[18px]!">lunch_dining</mat-icon> Burgers
            </button>

            <button
              type="button"
              (click)="openCategory('pizza'); mobileMenuOpen.set(false)"
              class="p-2.5 rounded-sm font-medium text-neutral-200 hover:bg-[#292929] hover:text-[#F5B51B] flex items-center gap-2 text-left cursor-pointer"
            >
              <mat-icon class="text-[#F5B51B] text-[18px]!">local_pizza</mat-icon> Pizzas
            </button>

            <button
              type="button"
              (click)="openCategory('chicken'); mobileMenuOpen.set(false)"
              class="p-2.5 rounded-sm font-medium text-neutral-200 hover:bg-[#292929] hover:text-[#F5B51B] flex items-center gap-2 text-left cursor-pointer"
            >
              <mat-icon class="text-[#F5B51B] text-[18px]!">set_meal</mat-icon> Chicken
            </button>

            <button
              type="button"
              (click)="openCategory('sides'); mobileMenuOpen.set(false)"
              class="p-2.5 rounded-sm font-medium text-neutral-200 hover:bg-[#292929] hover:text-[#F5B51B] flex items-center gap-2 text-left cursor-pointer"
            >
              <mat-icon class="text-[#F5B51B] text-[18px]!">fastfood</mat-icon> Sides
            </button>

            <button
              type="button"
              (click)="openCategory('drinks'); mobileMenuOpen.set(false)"
              class="p-2.5 rounded-sm font-medium text-neutral-200 hover:bg-[#292929] hover:text-[#F5B51B] flex items-center gap-2 text-left cursor-pointer"
            >
              <mat-icon class="text-[#F5B51B] text-[18px]!">local_bar</mat-icon> Drinks
            </button>

            <button
              type="button"
              (click)="openCategory('deals'); mobileMenuOpen.set(false)"
              class="p-2.5 rounded-sm font-medium text-neutral-200 hover:bg-[#292929] hover:text-[#F5B51B] flex items-center gap-2 text-left cursor-pointer"
            >
              <mat-icon class="text-[#F5B51B] text-[18px]!">stars</mat-icon> Deals
            </button>

            <button
              type="button"
              (click)="navService.openCms(); mobileMenuOpen.set(false)"
              class="p-2.5 rounded-sm font-medium text-neutral-200 hover:bg-[#292929] hover:text-[#F5B51B] flex items-center gap-2 text-left cursor-pointer"
            >
              <mat-icon class="text-[#F5B51B] text-[18px]!">admin_panel_settings</mat-icon> Staff CMS
            </button>

            <button
              type="button"
              (click)="navService.goToHome('locations'); mobileMenuOpen.set(false)"
              class="p-2.5 rounded-sm font-medium text-neutral-200 hover:bg-[#292929] hover:text-[#F5B51B] flex items-center gap-2 text-left cursor-pointer"
            >
              <mat-icon class="text-[#F5B51B] text-[18px]!">place</mat-icon> Branches
            </button>
          </div>

          <div class="pt-2 flex flex-col gap-2">
            <div class="bg-[#292929] border border-white/10 p-3 text-xs text-neutral-300 flex items-center justify-between">
              <div class="flex items-center gap-2">
                <mat-icon class="text-[#F5B51B] text-[18px]!">two_wheeler</mat-icon>
                <span>Branch Delivery in 30-45 mins</span>
              </div>
              <span class="font-bold text-[#F5B51B]">{{ cartService.selectedBranch().area }}</span>
            </div>

            <a
              id="mobile-call-branch-btn"
              [href]="'tel:' + cartService.selectedBranch().phones[0].replace(' ', '')"
              class="w-full flex items-center justify-center gap-2 bg-[#C91824] hover:bg-[#7F1018] text-white py-3 font-bold text-sm tracking-wide rounded-xs transition-colors"
            >
              <mat-icon class="text-white text-[18px]!">call</mat-icon>
              Call {{ cartService.selectedBranch().name }}: {{ cartService.selectedBranch().phones[0] }}
            </a>
          </div>
        </div>
      }
    </header>
  `
})
export class Navbar {
  cartService = inject(CartService);
  navService = inject(NavigationService);
  cmsAuth = inject(CmsAuthService);
  branches = BRANCH_LOCATIONS;
  mobileMenuOpen = signal<boolean>(false);

  onBranchChange(event: Event) {
    const val = (event.target as HTMLSelectElement).value;
    this.cartService.setBranch(val);
  }

  openCategory(cat: FastFoodCategoryKey) {
    this.navService.openCategory(cat);
  }
}
