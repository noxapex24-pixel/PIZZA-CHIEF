import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { CartService } from '../../services/cart.service';
import { MenuItem, PIZZA_CHEF_MENU } from '../../data/menu.data';

@Component({
  selector: 'app-deals-section',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, MatIconModule],
  template: `
    <section id="deals" class="py-20 bg-[#151515] text-white relative overflow-hidden border-b border-[#7F1018]/40">
      
      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <!-- Section Header -->
        <div class="text-center max-w-3xl mx-auto mb-14">
          <span class="font-cursive text-4xl text-[#F5B51B] block mb-1">Value Combos</span>
          <h2 class="text-3xl sm:text-5xl font-bold font-serif text-[#FFF9EE] uppercase tracking-wide">
            Special Value Deals
          </h2>
          <p class="text-neutral-300 text-sm sm:text-base mt-2 font-light">
            Generous feast combinations of artisanal pizzas, crispy burgers, golden broast chicken, and chilled soft drinks.
          </p>
        </div>

        <!-- MEGA FAMILY DEALS SPOTLIGHT (Deal 10 & Deal 11) -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          
          <!-- DEAL 10: Family Festival -->
          <div class="relative bg-[#292929] text-white border border-[#F5B51B]/40 rounded-sm shadow-xl p-6 sm:p-8 flex flex-col justify-between group hover:border-[#F5B51B] transition-all">
            <div class="absolute top-4 right-4 bg-[#F5B51B] text-[#151515] font-extrabold text-[10px] px-3 py-1 uppercase tracking-widest rounded-xs">
              FAMILY SAVER
            </div>

            <div>
              <span class="text-[11px] font-bold text-[#F5B51B] uppercase tracking-wider mb-1 block">DEAL 10</span>
              <h3 class="text-2xl sm:text-3xl font-bold font-serif text-[#FFF9EE] group-hover:text-[#F5B51B] transition-colors uppercase">
                FAMILY FESTIVAL
              </h3>
              <p class="text-xs font-urdu text-[#D9B45B] font-bold mb-4">فیملی فیسٹیول ڈیل - مکمل فیملی دعوت</p>

              <div class="text-3xl sm:text-4xl font-bold text-[#F5B51B] mb-6 font-serif">
                Rs. 5200/-
              </div>

              <!-- Item checklist -->
              <div class="space-y-2.5 mb-6 text-xs text-neutral-300 bg-[#151515] p-4 rounded-sm border border-white/10">
                <div class="flex items-center gap-2.5">
                  <mat-icon class="text-[#F5B51B] text-[18px]!">check_circle</mat-icon>
                  <span>1 Large 13" Artisan Pizza</span>
                </div>
                <div class="flex items-center gap-2.5">
                  <mat-icon class="text-[#F5B51B] text-[18px]!">check_circle</mat-icon>
                  <span>1 Medium 10" Artisan Pizza</span>
                </div>
                <div class="flex items-center gap-2.5">
                  <mat-icon class="text-[#F5B51B] text-[18px]!">check_circle</mat-icon>
                  <span>4 Zinger Burgers</span>
                </div>
                <div class="flex items-center gap-2.5">
                  <mat-icon class="text-[#F5B51B] text-[18px]!">check_circle</mat-icon>
                  <span>4 Pcs Crispy Fried Broast Chicken</span>
                </div>
                <div class="flex items-center gap-2.5">
                  <mat-icon class="text-[#F5B51B] text-[18px]!">check_circle</mat-icon>
                  <span>1 Jumbo Salted Fries</span>
                </div>
                <div class="flex items-center gap-2.5">
                  <mat-icon class="text-[#F5B51B] text-[18px]!">check_circle</mat-icon>
                  <span>1 Soft Drink 1.5 Ltr</span>
                </div>
              </div>
            </div>

            <button
              (click)="addDeal(getDealItem('deal-10'))"
              class="w-full bg-[#C91824] hover:bg-[#7F1018] text-white font-bold py-3.5 text-xs uppercase tracking-widest rounded-xs flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all cursor-pointer"
            >
              <mat-icon class="text-[18px]!">add_shopping_cart</mat-icon>
              <span>Order Family Festival (Rs. 5200)</span>
            </button>
          </div>

          <!-- DEAL 11: Birthday Deal -->
          <div class="relative bg-[#292929] text-white border border-[#C91824]/40 rounded-sm shadow-xl p-6 sm:p-8 flex flex-col justify-between group hover:border-[#C91824] transition-all">
            <div class="absolute top-4 right-4 bg-[#C91824] text-white font-bold text-[10px] px-3 py-1 uppercase tracking-widest rounded-xs">
              PARTY & EVENTS
            </div>

            <div>
              <span class="text-[11px] font-bold text-[#F5B51B] uppercase tracking-wider mb-1 block">DEAL 11</span>
              <h3 class="text-2xl sm:text-3xl font-bold font-serif text-[#FFF9EE] group-hover:text-[#F5B51B] transition-colors uppercase">
                BIRTHDAY CELEBRATION DEAL
              </h3>
              <p class="text-xs font-urdu text-[#D9B45B] font-bold mb-4">برتھ ڈے پارٹی ڈیل - 8 سے 10 افراد کے لیے</p>

              <div class="text-3xl sm:text-4xl font-bold text-[#F5B51B] mb-6 font-serif">
                Rs. 6400/-
              </div>

              <!-- Item checklist -->
              <div class="space-y-2.5 mb-6 text-xs text-neutral-300 bg-[#151515] p-4 rounded-sm border border-white/10">
                <div class="flex items-center gap-2.5">
                  <mat-icon class="text-[#F5B51B] text-[18px]!">check_circle</mat-icon>
                  <span>1 X-Large 17" Family Pizza</span>
                </div>
                <div class="flex items-center gap-2.5">
                  <mat-icon class="text-[#F5B51B] text-[18px]!">check_circle</mat-icon>
                  <span>1 Large 13" Pizza</span>
                </div>
                <div class="flex items-center gap-2.5">
                  <mat-icon class="text-[#F5B51B] text-[18px]!">check_circle</mat-icon>
                  <span>1 Medium 10" Pizza</span>
                </div>
                <div class="flex items-center gap-2.5">
                  <mat-icon class="text-[#F5B51B] text-[18px]!">check_circle</mat-icon>
                  <span>4 Zinger Burgers</span>
                </div>
                <div class="flex items-center gap-2.5">
                  <mat-icon class="text-[#F5B51B] text-[18px]!">check_circle</mat-icon>
                  <span>6 Pcs Crispy Broast Chicken</span>
                </div>
                <div class="flex items-center gap-2.5">
                  <mat-icon class="text-[#F5B51B] text-[18px]!">check_circle</mat-icon>
                  <span>1 Jumbo Fries</span>
                </div>
                <div class="flex items-center gap-2.5">
                  <mat-icon class="text-[#F5B51B] text-[18px]!">check_circle</mat-icon>
                  <span>2 Soft Drinks 1.5 Ltr</span>
                </div>
              </div>
            </div>

            <button
              (click)="addDeal(getDealItem('deal-11'))"
              class="w-full bg-[#C91824] hover:bg-[#7F1018] text-white font-bold py-3.5 text-xs uppercase tracking-widest rounded-xs flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all cursor-pointer"
            >
              <mat-icon class="text-[18px]!">add_shopping_cart</mat-icon>
              <span>Order Birthday Deal (Rs. 6400)</span>
            </button>
          </div>

        </div>

        <!-- DEALS 1 to 9 GRID -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          @for (deal of dealsList(); track deal.id) {
            <div class="bg-[#292929] border border-white/10 hover:border-[#F5B51B] rounded-sm p-6 shadow-md flex flex-col justify-between group transition-all">
              
              <div>
                <!-- Top Badge & Price Header -->
                <div class="flex items-center justify-between gap-2 mb-3">
                  <span class="bg-[#151515] text-[#F5B51B] border border-[#F5B51B]/30 text-[10px] font-bold px-2.5 py-1 uppercase tracking-widest rounded-xs">
                    {{ deal.name.split(':')[0] }}
                  </span>
                  <span class="text-2xl font-bold text-[#F5B51B] font-serif">
                    Rs. {{ deal.price }}
                  </span>
                </div>

                <h4 class="text-base font-bold text-[#FFF9EE] group-hover:text-[#F5B51B] transition-colors uppercase font-serif">
                  {{ deal.name.split(':')[1] || deal.name }}
                </h4>

                @if (deal.urduName) {
                  <p class="text-xs font-urdu text-[#D9B45B] font-bold mb-3">{{ deal.urduName }}</p>
                }

                <!-- Items Pill List -->
                <div class="bg-[#151515] p-3.5 rounded-sm mb-5 space-y-1.5 border border-white/5">
                  @for (part of getDealParts(deal.description); track part) {
                    <div class="flex items-center gap-2 text-xs text-neutral-300">
                      <mat-icon class="text-[#F5B51B] text-[14px]! shrink-0">check</mat-icon>
                      <span class="font-normal">{{ part }}</span>
                    </div>
                  }
                </div>
              </div>

              <button
                (click)="addDeal(deal)"
                class="w-full bg-[#C91824] hover:bg-[#7F1018] text-white font-bold py-2.5 text-xs uppercase tracking-widest rounded-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <mat-icon class="text-[16px]!">add_shopping_cart</mat-icon>
                <span>Add Deal (Rs. {{ deal.price }})</span>
              </button>

            </div>
          }
        </div>

      </div>
    </section>
  `
})
export class DealsSection {
  cartService = inject(CartService);

  dealsList = signal<MenuItem[]>(
    PIZZA_CHEF_MENU.filter(m => m.category === 'deals' && m.id !== 'deal-10' && m.id !== 'deal-11')
  );

  getDealItem(id: string): MenuItem {
    return PIZZA_CHEF_MENU.find(m => m.id === id) || PIZZA_CHEF_MENU[0];
  }

  getDealParts(description?: string): string[] {
    if (!description) return [];
    return description.split('+').map(p => p.trim()).filter(Boolean);
  }

  addDeal(deal: MenuItem) {
    if (deal) {
      this.cartService.addItem(deal, {
        sizePrice: deal.price,
        quantity: 1
      });
    }
  }
}
