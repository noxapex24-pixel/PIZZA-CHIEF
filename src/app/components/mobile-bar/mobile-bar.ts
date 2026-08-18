import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-mobile-bar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, MatIconModule],
  template: `
    <div class="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0c0b0b]/95 backdrop-blur-md border-t border-white/10 px-4 py-2.5 shadow-2xl text-white">
      <div class="flex items-center justify-between gap-2 max-w-md mx-auto">
        
        <!-- Call Branch -->
        <a
          [href]="'tel:' + cartService.selectedBranch().phones[0].replace(' ', '')"
          class="flex flex-col items-center justify-center p-1 text-neutral-300 hover:text-[#c59d5f] focus:outline-hidden transition-colors"
          title="Call Branch"
        >
          <mat-icon class="text-[#c59d5f] text-[20px]!">call</mat-icon>
          <span class="text-[9px] font-bold uppercase tracking-wider mt-0.5 font-serif">Call</span>
        </a>

        <!-- WhatsApp -->
        <a
          [href]="'https://wa.me/' + cartService.selectedBranch().whatsapp"
          target="_blank"
          class="flex flex-col items-center justify-center p-1 text-neutral-300 hover:text-emerald-400 focus:outline-hidden transition-colors"
          title="WhatsApp Branch"
        >
          <mat-icon class="text-emerald-500 text-[20px]!">chat</mat-icon>
          <span class="text-[9px] font-bold uppercase tracking-wider mt-0.5 font-serif">WhatsApp</span>
        </a>

        <!-- Cart View / Checkout CTA Button -->
        <button
          type="button"
          (click)="cartService.openDrawer()"
          class="flex-1 ml-2 flex items-center justify-between bg-[#c59d5f] hover:bg-[#b08749] text-white rounded-xs px-4 py-2.5 shadow-xs font-bold text-xs uppercase tracking-wider transition-all cursor-pointer"
        >
          <div class="flex items-center gap-2">
            <div class="relative">
              <mat-icon class="text-[18px]!">shopping_cart</mat-icon>
              @if (cartService.totalItemsCount() > 0) {
                <span class="absolute -top-2 -right-2 bg-red-700 text-white text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center border border-black">
                  {{ cartService.totalItemsCount() }}
                </span>
              }
            </div>
            <span class="font-serif">Cart</span>
          </div>

          <span class="text-white font-serif font-bold">
            Rs. {{ cartService.subtotal() }}
          </span>
        </button>

      </div>
    </div>
  `
})
export class MobileBar {
  cartService = inject(CartService);
}
