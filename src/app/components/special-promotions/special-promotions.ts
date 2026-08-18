import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { CartService } from '../../services/cart.service';
import { PIZZA_CHEF_MENU } from '../../data/menu.data';

@Component({
  selector: 'app-special-promotions',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, MatIconModule],
  template: `
    <section class="py-20 bg-[#FFF9EE] text-[#292929] relative overflow-hidden border-b border-[#F3EBDD]">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <!-- Section Title Header -->
        <div class="text-center max-w-2xl mx-auto mb-14">
          <span class="font-cursive text-4xl text-[#C91824] block mb-1">Specialties</span>
          <h2 class="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-[#151515] uppercase tracking-wide">
            Chef's Signature Creations
          </h2>
          <p class="text-neutral-600 text-sm sm:text-base mt-2 font-light">
            Exclusive loaded artisan recipes crafted for extreme flavor lovers and late night cravings.
          </p>
        </div>

        <!-- Two Mega Feature Banners -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          
          <!-- DOUBLE BEAST PIZZA -->
          <div class="relative bg-[#F3EBDD] border border-[#D9B45B]/40 rounded-sm p-6 sm:p-8 flex flex-col justify-between group shadow-sm hover:shadow-md transition-all">
            <div>
              <div class="flex items-center justify-between gap-2 mb-3">
                <span class="px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider bg-[#151515] text-[#F5B51B] rounded-xs">
                  BEAST PIZZA
                </span>
                <span class="text-2xl sm:text-3xl font-bold text-[#C91824] font-serif">Rs. 1499/-</span>
              </div>

              <h3 class="text-2xl sm:text-3xl font-bold text-[#151515] group-hover:text-[#C91824] transition-colors font-serif">
                DOUBLE BEAST Pizza
              </h3>
              <p class="text-xs font-urdu text-[#7F1018] font-bold mb-4">ڈبل بیسٹ پیزا - انتہائی لذیذ اور مصالحہ دار</p>

              <div class="aspect-16/9 rounded-sm overflow-hidden mb-4 border border-[#D9B45B]/30 bg-[#151515]">
                <img
                  src="https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=800&q=80"
                  alt="Double Beast Pizza"
                  class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerpolicy="no-referrer"
                />
              </div>

              <p class="text-neutral-700 text-sm mb-4 leading-relaxed font-light">
                Square-crust loaded pizza topped with double layers of smoked spicy chicken, black olives, crisp veggies, and heavy criss-cross creamy garlic dip drizzle.
              </p>
            </div>

            <div class="pt-4 border-t border-neutral-300/80 flex items-center justify-between gap-4">
              <div class="text-xs text-neutral-600">
                <span class="block text-[#151515] font-semibold uppercase">Square Loaded Crust</span>
                <span>Feeds 2–3 Persons</span>
              </div>

              <button
                id="add-double-beast-btn"
                (click)="addDoubleBeast()"
                class="inline-flex items-center gap-2 bg-[#C91824] hover:bg-[#7F1018] text-white font-bold px-5 py-3 text-xs uppercase tracking-widest rounded-sm shadow-md hover:shadow-lg transition-all cursor-pointer focus:outline-hidden"
              >
                <mat-icon class="text-[18px]!">shopping_cart</mat-icon>
                <span>Order Beast (Rs. 1499)</span>
              </button>
            </div>
          </div>

          <!-- MIGHTY COMBO DELIGHT -->
          <div class="relative bg-[#F3EBDD] border border-[#D9B45B]/40 rounded-sm p-6 sm:p-8 flex flex-col justify-between group shadow-sm hover:shadow-md transition-all">
            <div>
              <div class="flex items-center justify-between gap-2 mb-3">
                <span class="px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider bg-[#151515] text-[#F5B51B] rounded-xs">
                  MIGHTY COMBO
                </span>
                <span class="text-2xl sm:text-3xl font-bold text-[#C91824] font-serif">Rs. 750/-</span>
              </div>

              <h3 class="text-2xl sm:text-3xl font-bold text-[#151515] group-hover:text-[#C91824] transition-colors font-serif">
                MIGHTY COMBO DELIGHT!
              </h3>
              <p class="text-xs font-urdu text-[#7F1018] font-bold mb-4">مائٹی کمبو ڈیلائٹ - برگر، فرائز اور ڈرنک</p>

              <div class="aspect-16/9 rounded-sm overflow-hidden mb-4 border border-[#D9B45B]/30 bg-[#151515]">
                <img
                  src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80"
                  alt="Mighty Combo Delight"
                  class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerpolicy="no-referrer"
                />
              </div>

              <p class="text-neutral-700 text-sm mb-4 leading-relaxed font-light">
                Huge Mighty Double Zinger Burger dripping with creamy cheese and chef sauce, paired with hot golden salted fries and a chilled Pepsi.
              </p>
            </div>

            <div class="pt-4 border-t border-neutral-300/80 flex items-center justify-between gap-4">
              <div class="text-xs text-neutral-600">
                <span class="block text-[#151515] font-semibold uppercase">Burger + Fries + Drink</span>
                <span>Complete Meal</span>
              </div>

              <button
                id="add-mighty-combo-btn"
                (click)="addMightyCombo()"
                class="inline-flex items-center gap-2 bg-[#C91824] hover:bg-[#7F1018] text-white font-bold px-5 py-3 text-xs uppercase tracking-widest rounded-sm shadow-md hover:shadow-lg transition-all cursor-pointer focus:outline-hidden"
              >
                <mat-icon class="text-[18px]!">shopping_cart</mat-icon>
                <span>Order Combo (Rs. 750)</span>
              </button>
            </div>
          </div>

        </div>

        <!-- MIDNIGHT DEALS ROW -->
        <div id="midnight-deals" class="bg-[#151515] text-white rounded-sm border border-[#7F1018]/50 shadow-2xl p-6 sm:p-10 relative overflow-hidden">
          
          <div class="flex flex-col lg:flex-row items-center justify-between gap-6 mb-10 text-center lg:text-left">
            <div>
              <div class="inline-flex items-center gap-2 bg-[#292929] text-[#F5B51B] text-[11px] font-bold px-3.5 py-1 uppercase tracking-widest border border-[#F5B51B]/40 rounded-xs mb-2">
                <mat-icon class="text-[16px]!">nights_stay</mat-icon> MIDNIGHT SPECIAL
              </div>
              <h3 class="text-2xl sm:text-4xl font-bold font-serif text-[#FFF9EE] uppercase tracking-wide">
                Midnight Pair Savings
              </h3>
              <p class="text-[#F5B51B] font-semibold text-xs sm:text-sm mt-1 uppercase tracking-wider">
                ⏰ 9:00 PM TILL CLOSING — 2 PIZZAS MEGA SAVINGS
              </p>
            </div>

            <div class="bg-[#292929] border border-white/10 px-5 py-2.5 rounded-sm flex items-center gap-3">
              <mat-icon class="text-[#F5B51B] text-[24px]!">schedule</mat-icon>
              <div class="text-xs text-left">
                <span class="text-neutral-400 block uppercase font-medium text-[10px]">Active Daily</span>
                <span class="text-white font-bold tracking-wider">9:00 PM – 2:00 AM</span>
              </div>
            </div>
          </div>

          <!-- 4 Midnight Deal Cards -->
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <!-- 2 Small -->
            <div class="bg-[#292929] border border-white/10 hover:border-[#F5B51B] rounded-sm p-6 text-center transition-all flex flex-col justify-between">
              <div>
                <span class="text-[11px] uppercase font-bold text-[#F5B51B] tracking-widest block">PAIR DEAL</span>
                <h4 class="text-xl font-bold text-[#FFF9EE] mt-1 uppercase font-serif">2 SMALL</h4>
                <p class="text-xs text-neutral-400 mb-3">2x 8" Small Pizzas</p>
                <div class="text-3xl font-bold text-[#F5B51B] mb-4 font-serif">Rs. 1100</div>
              </div>
              <button
                (click)="addMidnightDeal('2 Small', 1100)"
                class="w-full bg-[#C91824] hover:bg-[#7F1018] text-white font-bold py-2.5 text-xs uppercase tracking-widest rounded-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <mat-icon class="text-[16px]!">add_shopping_cart</mat-icon>
                <span>Add 2 Small</span>
              </button>
            </div>

            <!-- 2 Medium -->
            <div class="bg-[#292929] border-2 border-[#F5B51B] rounded-sm p-6 text-center transition-all flex flex-col justify-between relative shadow-lg">
              <div class="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#F5B51B] text-[#151515] text-[9px] font-black px-3 py-0.5 uppercase tracking-wider rounded-xs">
                Most Popular
              </div>
              <div>
                <span class="text-[11px] uppercase font-bold text-[#F5B51B] tracking-widest block">PAIR DEAL</span>
                <h4 class="text-xl font-bold text-[#FFF9EE] mt-1 uppercase font-serif">2 MEDIUM</h4>
                <p class="text-xs text-neutral-400 mb-3">2x 10" Medium Pizzas</p>
                <div class="text-3xl font-bold text-[#F5B51B] mb-4 font-serif">Rs. 2100</div>
              </div>
              <button
                (click)="addMidnightDeal('2 Medium', 2100)"
                class="w-full bg-[#F5B51B] hover:bg-[#D9B45B] text-[#151515] font-extrabold py-2.5 text-xs uppercase tracking-widest rounded-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-md"
              >
                <mat-icon class="text-[16px]!">add_shopping_cart</mat-icon>
                <span>Add 2 Medium</span>
              </button>
            </div>

            <!-- 2 Large -->
            <div class="bg-[#292929] border border-white/10 hover:border-[#F5B51B] rounded-sm p-6 text-center transition-all flex flex-col justify-between">
              <div>
                <span class="text-[11px] uppercase font-bold text-[#F5B51B] tracking-widest block">PAIR DEAL</span>
                <h4 class="text-xl font-bold text-[#FFF9EE] mt-1 uppercase font-serif">2 LARGE</h4>
                <p class="text-xs text-neutral-400 mb-3">2x 13" Large Pizzas</p>
                <div class="text-3xl font-bold text-[#F5B51B] mb-4 font-serif">Rs. 2800</div>
              </div>
              <button
                (click)="addMidnightDeal('2 Large', 2800)"
                class="w-full bg-[#C91824] hover:bg-[#7F1018] text-white font-bold py-2.5 text-xs uppercase tracking-widest rounded-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <mat-icon class="text-[16px]!">add_shopping_cart</mat-icon>
                <span>Add 2 Large</span>
              </button>
            </div>

            <!-- 2 X-Large -->
            <div class="bg-[#292929] border border-white/10 hover:border-[#F5B51B] rounded-sm p-6 text-center transition-all flex flex-col justify-between">
              <div>
                <span class="text-[11px] uppercase font-bold text-[#F5B51B] tracking-widest block">FAMILY PAIR</span>
                <h4 class="text-xl font-bold text-[#FFF9EE] mt-1 uppercase font-serif">2 X-LARGE</h4>
                <p class="text-xs text-neutral-400 mb-3">2x 17" Family Pizzas</p>
                <div class="text-3xl font-bold text-[#F5B51B] mb-4 font-serif">Rs. 4500</div>
              </div>
              <button
                (click)="addMidnightDeal('2 X-Large', 4500)"
                class="w-full bg-[#C91824] hover:bg-[#7F1018] text-white font-bold py-2.5 text-xs uppercase tracking-widest rounded-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <mat-icon class="text-[16px]!">add_shopping_cart</mat-icon>
                <span>Add 2 X-Large</span>
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  `
})
export class SpecialPromotions {
  cartService = inject(CartService);

  addDoubleBeast() {
    const item = PIZZA_CHEF_MENU.find(m => m.id === 'promo-double-beast');
    if (item) {
      this.cartService.addItem(item, {
        sizeLabel: 'Square Loaded Crust',
        sizePrice: 1499,
        quantity: 1
      });
    }
  }

  addMightyCombo() {
    const item = PIZZA_CHEF_MENU.find(m => m.id === 'promo-mighty-combo');
    if (item) {
      this.cartService.addItem(item, {
        sizeLabel: 'Combo (Burger + Fries + Drink)',
        sizePrice: 750,
        quantity: 1
      });
    }
  }

  addMidnightDeal(sizeLabel: string, price: number) {
    const midnightItem = PIZZA_CHEF_MENU.find(m => m.id.startsWith('midnight') && m.price === price) || {
      id: `midnight-${sizeLabel.toLowerCase().replace(' ', '-')}`,
      name: `Midnight Deal — ${sizeLabel} Pizzas`,
      category: 'midnight-deals' as const,
      price,
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80',
      description: `2 Fresh ${sizeLabel} Pizzas with rich toppings. Available 9 PM till close.`
    };

    this.cartService.addItem(midnightItem, {
      sizeLabel: `${sizeLabel} (Pair)`,
      sizePrice: price,
      quantity: 1
    });
  }
}
