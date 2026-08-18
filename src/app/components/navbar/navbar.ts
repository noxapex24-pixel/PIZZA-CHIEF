import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { CartService } from '../../services/cart.service';
import { BRANCH_LOCATIONS } from '../../data/menu.data';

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

          <!-- Right: Branch Selector & Delivery Badge -->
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
          <a href="#" class="flex items-center gap-3 group focus:outline-hidden">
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
          </a>

          <!-- Desktop Navigation Links -->
          <nav class="hidden lg:flex items-center gap-6 xl:gap-8 text-sm font-medium tracking-wide">
            <a href="#home" class="text-[#FFF9EE] hover:text-[#F5B51B] transition-colors relative py-1 hover:border-b-2 hover:border-[#C91824]">Home</a>
            <a href="#about" class="text-neutral-300 hover:text-[#F5B51B] transition-colors relative py-1 hover:border-b-2 hover:border-[#C91824]">About</a>
            <a href="#menu" class="text-neutral-300 hover:text-[#F5B51B] transition-colors relative py-1 hover:border-b-2 hover:border-[#C91824]">Menu</a>
            <a href="#pizzas" class="text-neutral-300 hover:text-[#F5B51B] transition-colors relative py-1 hover:border-b-2 hover:border-[#C91824]">Pizzas</a>
            <a href="#deals" class="text-neutral-300 hover:text-[#F5B51B] transition-colors relative py-1 hover:border-b-2 hover:border-[#C91824]">Deals</a>
            <a href="#platters" class="text-neutral-300 hover:text-[#F5B51B] transition-colors relative py-1 hover:border-b-2 hover:border-[#C91824]">Platters</a>
            <a href="#beverages" class="text-neutral-300 hover:text-[#F5B51B] transition-colors relative py-1 hover:border-b-2 hover:border-[#C91824]">Drinks</a>
            <a href="#locations" class="text-neutral-300 hover:text-[#F5B51B] transition-colors relative py-1 hover:border-b-2 hover:border-[#C91824]">Branches</a>
          </nav>

          <!-- Right Action Controls -->
          <div class="flex items-center gap-3.5">
            
            <!-- Quick Search Jump -->
            <a
              id="search-jump-btn"
              href="#menu"
              class="p-2 text-neutral-300 hover:text-[#F5B51B] transition-colors"
              title="Search Menu"
            >
              <mat-icon class="text-[22px]!">search</mat-icon>
            </a>

            <!-- Cart Trigger Button -->
            <button
              id="header-cart-btn"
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
            <a
              id="header-order-now-btn"
              href="#menu"
              class="hidden sm:inline-flex items-center gap-2 bg-[#C91824] hover:bg-[#7F1018] text-white font-bold text-xs uppercase tracking-widest px-5 py-2.5 rounded-sm shadow-md transition-all"
            >
              <span>Order Online</span>
            </a>

            <!-- Mobile Hamburger Button -->
            <button
              id="mobile-menu-toggle-btn"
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
            <a (click)="mobileMenuOpen.set(false)" href="#home" class="p-2.5 rounded-sm font-medium text-neutral-200 hover:bg-[#292929] hover:text-[#F5B51B] flex items-center gap-2">
              <mat-icon class="text-[#F5B51B] text-[18px]!">home</mat-icon> Home
            </a>
            <a (click)="mobileMenuOpen.set(false)" href="#about" class="p-2.5 rounded-sm font-medium text-neutral-200 hover:bg-[#292929] hover:text-[#F5B51B] flex items-center gap-2">
              <mat-icon class="text-[#F5B51B] text-[18px]!">info</mat-icon> About Us
            </a>
            <a (click)="mobileMenuOpen.set(false)" href="#menu" class="p-2.5 rounded-sm font-medium text-neutral-200 hover:bg-[#292929] hover:text-[#F5B51B] flex items-center gap-2">
              <mat-icon class="text-[#F5B51B] text-[18px]!">restaurant_menu</mat-icon> Full Menu
            </a>
            <a (click)="mobileMenuOpen.set(false)" href="#pizzas" class="p-2.5 rounded-sm font-medium text-neutral-200 hover:bg-[#292929] hover:text-[#F5B51B] flex items-center gap-2">
              <mat-icon class="text-[#F5B51B] text-[18px]!">local_pizza</mat-icon> Pizzas
            </a>
            <a (click)="mobileMenuOpen.set(false)" href="#deals" class="p-2.5 rounded-sm font-medium text-neutral-200 hover:bg-[#292929] hover:text-[#F5B51B] flex items-center gap-2">
              <mat-icon class="text-[#F5B51B] text-[18px]!">local_offer</mat-icon> Deals
            </a>
            <a (click)="mobileMenuOpen.set(false)" href="#platters" class="p-2.5 rounded-sm font-medium text-neutral-200 hover:bg-[#292929] hover:text-[#F5B51B] flex items-center gap-2">
              <mat-icon class="text-[#F5B51B] text-[18px]!">tapas</mat-icon> Platters
            </a>
            <a (click)="mobileMenuOpen.set(false)" href="#beverages" class="p-2.5 rounded-sm font-medium text-neutral-200 hover:bg-[#292929] hover:text-[#F5B51B] flex items-center gap-2">
              <mat-icon class="text-[#F5B51B] text-[18px]!">icecream</mat-icon> Shakes
            </a>
            <a (click)="mobileMenuOpen.set(false)" href="#locations" class="p-2.5 rounded-sm font-medium text-neutral-200 hover:bg-[#292929] hover:text-[#F5B51B] flex items-center gap-2">
              <mat-icon class="text-[#F5B51B] text-[18px]!">place</mat-icon> Locations
            </a>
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
  branches = BRANCH_LOCATIONS;
  mobileMenuOpen = signal<boolean>(false);

  onBranchChange(event: Event) {
    const val = (event.target as HTMLSelectElement).value;
    this.cartService.setBranch(val);
  }
}
