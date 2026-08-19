import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { CartService } from '../../services/cart.service';
import { NavigationService } from '../../services/navigation.service';

@Component({
  selector: 'app-mobile-bar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, MatIconModule],
  template: `
    <div class="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#151515]/95 backdrop-blur-md border-t border-[#D9B45B]/20 px-3 py-2 shadow-2xl text-white">
      <div class="flex items-center justify-between gap-1.5 max-w-md mx-auto">
        
        <!-- Home / Menu Toggle -->
        @if (navService.currentView() === 'menu') {
          <button
            type="button"
            (click)="navService.goToHome()"
            class="flex flex-col items-center justify-center p-1.5 text-neutral-300 hover:text-[#F5B51B] focus:outline-hidden transition-colors cursor-pointer"
            title="Return to Home"
          >
            <mat-icon class="text-[#F5B51B] text-[20px]!">home</mat-icon>
            <span class="text-[9px] font-bold uppercase tracking-wider mt-0.5 font-serif">Home</span>
          </button>
        } @else {
          <button
            type="button"
            (click)="navService.openMenu('all')"
            class="flex flex-col items-center justify-center p-1.5 text-neutral-300 hover:text-[#F5B51B] focus:outline-hidden transition-colors cursor-pointer"
            title="Explore Menu"
          >
            <mat-icon class="text-[#F5B51B] text-[20px]!">restaurant_menu</mat-icon>
            <span class="text-[9px] font-bold uppercase tracking-wider mt-0.5 font-serif">Menu</span>
          </button>
        }

        <!-- Call Branch -->
        <a
          [href]="'tel:' + cartService.selectedBranch().phones[0].replace(' ', '')"
          class="flex flex-col items-center justify-center p-1.5 text-neutral-300 hover:text-[#F5B51B] focus:outline-hidden transition-colors"
          title="Call Branch"
        >
          <mat-icon class="text-[#F5B51B] text-[20px]!">call</mat-icon>
          <span class="text-[9px] font-bold uppercase tracking-wider mt-0.5 font-serif">Call</span>
        </a>

        <!-- WhatsApp -->
        <a
          [href]="'https://wa.me/' + cartService.selectedBranch().whatsapp"
          target="_blank"
          class="flex flex-col items-center justify-center p-1.5 text-neutral-300 hover:text-emerald-400 focus:outline-hidden transition-colors"
          title="WhatsApp Branch"
        >
          <mat-icon class="text-emerald-500 text-[20px]!">chat</mat-icon>
          <span class="text-[9px] font-bold uppercase tracking-wider mt-0.5 font-serif">WhatsApp</span>
        </a>

        <!-- Cart View / Checkout CTA Button -->
        <button
          type="button"
          (click)="cartService.openDrawer()"
          class="flex-1 ml-1 flex items-center justify-between bg-[#C91824] hover:bg-[#7F1018] text-white rounded-xs px-3.5 py-2 shadow-xs font-bold text-xs uppercase tracking-wider transition-all cursor-pointer"
        >
          <div class="flex items-center gap-1.5">
            <div class="relative">
              <mat-icon class="text-[18px]!">shopping_cart</mat-icon>
              @if (cartService.totalItemsCount() > 0) {
                <span class="absolute -top-2 -right-2 bg-[#F5B51B] text-[#151515] text-[9px] font-black rounded-full w-4 h-4 flex items-center justify-center border border-black">
                  {{ cartService.totalItemsCount() }}
                </span>
              }
            </div>
            <span class="font-serif">Cart</span>
          </div>

          <span class="text-[#FFF9EE] font-serif font-bold">
            Rs. {{ cartService.subtotal() }}
          </span>
        </button>

      </div>
    </div>
  `
})
export class MobileBar {
  cartService = inject(CartService);
  navService = inject(NavigationService);
}
