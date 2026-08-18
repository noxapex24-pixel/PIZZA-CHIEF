import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { CartService } from '../../services/cart.service';
import { PIZZA_CHEF_MENU } from '../../data/menu.data';

@Component({
  selector: 'app-platters-section',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, MatIconModule],
  template: `
    <section id="platters" class="py-20 bg-[#FFF9EE] border-b border-[#F3EBDD]">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <!-- Header -->
        <div class="text-center max-w-3xl mx-auto mb-14">
          <span class="font-cursive text-4xl text-[#C91824] block mb-1">Feast Boxes</span>
          <h2 class="text-3xl sm:text-5xl font-bold font-serif text-[#151515] uppercase tracking-wide">
            Signature Platter Boxes
          </h2>
          <p class="text-neutral-600 text-sm sm:text-base mt-2 font-light">
            Generous high-value feasts served hot with chicken pieces, wings, gourmet burgers, fries, and drinks.
          </p>
        </div>

        <!-- 3 Platters Grid -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <!-- PLATER 1: Standard Plater -->
          <div class="bg-white border border-[#F3EBDD] rounded-sm shadow-xs hover:shadow-md hover:border-[#C91824]/40 p-6 sm:p-7 flex flex-col justify-between group transition-all">
            <div>
              <div class="flex items-center justify-between gap-2 mb-3">
                <span class="bg-[#151515] text-[#F5B51B] border border-[#F5B51B]/30 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-xs">
                  COMBO BOX
                </span>
                <span class="text-2xl font-bold text-[#C91824] font-serif">Rs. 1050/-</span>
              </div>

              <h3 class="text-2xl sm:text-3xl font-bold font-serif text-[#151515] group-hover:text-[#C91824] transition-colors uppercase">
                PLATER
              </h3>
              <p class="text-xs font-urdu text-[#7F1018] font-bold mb-4">پلیٹر کمبو باکس</p>

              <div class="aspect-16/10 rounded-sm overflow-hidden mb-5 bg-[#151515]">
                <img
                  src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80"
                  alt="Pizza Chef Plater"
                  class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerpolicy="no-referrer"
                />
              </div>

              <div class="space-y-2.5 text-xs text-neutral-700 bg-[#F3EBDD]/60 p-4 rounded-sm border border-[#D9B45B]/30 mb-6">
                <div class="flex items-center gap-2.5">
                  <mat-icon class="text-[#C91824] text-[18px]!">check_circle</mat-icon>
                  <span>1 Crispy Chicken Piece</span>
                </div>
                <div class="flex items-center gap-2.5">
                  <mat-icon class="text-[#C91824] text-[18px]!">check_circle</mat-icon>
                  <span>4 Spicy Hot Wings</span>
                </div>
                <div class="flex items-center gap-2.5">
                  <mat-icon class="text-[#C91824] text-[18px]!">check_circle</mat-icon>
                  <span>1 Chicken Patty Burger</span>
                </div>
                <div class="flex items-center gap-2.5">
                  <mat-icon class="text-[#C91824] text-[18px]!">check_circle</mat-icon>
                  <span>1 Regular Salted Fries</span>
                </div>
                <div class="flex items-center gap-2.5">
                  <mat-icon class="text-[#C91824] text-[18px]!">check_circle</mat-icon>
                  <span>1 Soft Drink 345ml</span>
                </div>
              </div>
            </div>

            <button
              (click)="addPlatter('platter-standard')"
              class="w-full bg-[#C91824] hover:bg-[#7F1018] text-white font-bold py-3.5 text-xs uppercase tracking-widest rounded-xs flex items-center justify-center gap-2 shadow-xs transition-all cursor-pointer"
            >
              <mat-icon class="text-[18px]!">add_shopping_cart</mat-icon>
              <span>Order Plater (Rs. 1050)</span>
            </button>
          </div>

          <!-- PLATER 2: SPECIAL PLATER (Featured) -->
          <div class="bg-white border-2 border-[#F5B51B] rounded-sm shadow-md p-6 sm:p-7 flex flex-col justify-between group relative transition-all">
            <div class="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#F5B51B] text-[#151515] text-[10px] font-black px-3.5 py-0.5 uppercase tracking-widest rounded-xs shadow-xs">
              CHEF RECOMMENDED
            </div>

            <div>
              <div class="flex items-center justify-between gap-2 mb-3 mt-1">
                <span class="bg-[#151515] text-[#F5B51B] border border-[#F5B51B]/30 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-xs">
                  ZINGER PLATTER
                </span>
                <span class="text-2xl font-bold text-[#C91824] font-serif">Rs. 1150/-</span>
              </div>

              <h3 class="text-2xl sm:text-3xl font-bold font-serif text-[#151515] group-hover:text-[#C91824] transition-colors uppercase">
                SPECIAL PLATER
              </h3>
              <p class="text-xs font-urdu text-[#7F1018] font-bold mb-4">اسپیشل زنگر پلیٹر باکس</p>

              <div class="aspect-16/10 rounded-sm overflow-hidden mb-5 bg-[#151515]">
                <img
                  src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80"
                  alt="Pizza Chef Special Plater"
                  class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerpolicy="no-referrer"
                />
              </div>

              <div class="space-y-2.5 text-xs text-neutral-700 bg-[#F3EBDD]/60 p-4 rounded-sm border border-[#D9B45B]/40 mb-6">
                <div class="flex items-center gap-2.5">
                  <mat-icon class="text-[#C91824] text-[18px]!">check_circle</mat-icon>
                  <span>1 Crispy Chicken Piece</span>
                </div>
                <div class="flex items-center gap-2.5">
                  <mat-icon class="text-[#C91824] text-[18px]!">check_circle</mat-icon>
                  <span>4 Spicy Hot Wings</span>
                </div>
                <div class="flex items-center gap-2.5 text-neutral-900 font-bold">
                  <mat-icon class="text-[#C91824] text-[18px]!">check_circle</mat-icon>
                  <span>1 Crispy ZINGER Burger</span>
                </div>
                <div class="flex items-center gap-2.5">
                  <mat-icon class="text-[#C91824] text-[18px]!">check_circle</mat-icon>
                  <span>1 Regular Salted Fries</span>
                </div>
                <div class="flex items-center gap-2.5">
                  <mat-icon class="text-[#C91824] text-[18px]!">check_circle</mat-icon>
                  <span>1 Soft Drink 345ml</span>
                </div>
              </div>
            </div>

            <button
              (click)="addPlatter('platter-special')"
              class="w-full bg-[#F5B51B] hover:bg-[#D9B45B] text-[#151515] font-extrabold py-3.5 text-xs uppercase tracking-widest rounded-xs flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all cursor-pointer"
            >
              <mat-icon class="text-[#151515] text-[18px]!">add_shopping_cart</mat-icon>
              <span>Order Special (Rs. 1150)</span>
            </button>
          </div>

          <!-- PLATER 3: BROAST COMBO -->
          <div class="bg-white border border-[#F3EBDD] rounded-sm shadow-xs hover:shadow-md hover:border-[#C91824]/40 p-6 sm:p-7 flex flex-col justify-between group transition-all">
            <div>
              <div class="flex items-center justify-between gap-2 mb-3">
                <span class="bg-[#151515] text-[#F5B51B] border border-[#F5B51B]/30 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-xs">
                  CRISPY BROAST
                </span>
                <span class="text-2xl font-bold text-[#C91824] font-serif">Rs. 1300/-</span>
              </div>

              <h3 class="text-2xl sm:text-3xl font-bold font-serif text-[#151515] group-hover:text-[#C91824] transition-colors uppercase">
                BROAST COMBO
              </h3>
              <p class="text-xs font-urdu text-[#7F1018] font-bold mb-4">کرسپی بروسٹ کمبو باکس</p>

              <div class="aspect-16/10 rounded-sm overflow-hidden mb-5 bg-[#151515]">
                <img
                  src="https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&q=80"
                  alt="Pizza Chef Broast Combo"
                  class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerpolicy="no-referrer"
                />
              </div>

              <div class="space-y-2.5 text-xs text-neutral-700 bg-[#F3EBDD]/60 p-4 rounded-sm border border-[#D9B45B]/30 mb-6">
                <div class="flex items-center gap-2.5">
                  <mat-icon class="text-[#C91824] text-[18px]!">check_circle</mat-icon>
                  <span>4 Pcs Crispy Fried Chicken</span>
                </div>
                <div class="flex items-center gap-2.5">
                  <mat-icon class="text-[#C91824] text-[18px]!">check_circle</mat-icon>
                  <span>1 Regular Salted Fries</span>
                </div>
                <div class="flex items-center gap-2.5">
                  <mat-icon class="text-[#C91824] text-[18px]!">check_circle</mat-icon>
                  <span>2 Warm Dinner Rolls</span>
                </div>
                <div class="flex items-center gap-2.5">
                  <mat-icon class="text-[#C91824] text-[18px]!">check_circle</mat-icon>
                  <span>1 Soft Drink 345ml</span>
                </div>
                <div class="flex items-center gap-2.5">
                  <mat-icon class="text-[#C91824] text-[18px]!">check_circle</mat-icon>
                  <span>Chef House Garlic Mayo Dip</span>
                </div>
              </div>
            </div>

            <button
              (click)="addPlatter('platter-broast')"
              class="w-full bg-[#C91824] hover:bg-[#7F1018] text-white font-bold py-3.5 text-xs uppercase tracking-widest rounded-xs flex items-center justify-center gap-2 shadow-xs transition-all cursor-pointer"
            >
              <mat-icon class="text-[18px]!">add_shopping_cart</mat-icon>
              <span>Order Broast (Rs. 1300)</span>
            </button>
          </div>

        </div>

      </div>
    </section>
  `
})
export class PlattersSection {
  cartService = inject(CartService);

  addPlatter(id: string) {
    const item = PIZZA_CHEF_MENU.find(m => m.id === id);
    if (item) {
      this.cartService.addItem(item, {
        sizePrice: item.price,
        quantity: 1
      });
    }
  }
}
