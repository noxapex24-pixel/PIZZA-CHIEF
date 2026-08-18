import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { CartService } from '../../services/cart.service';
import { MenuItem, PIZZA_CHEF_MENU } from '../../data/menu.data';

@Component({
  selector: 'app-beverages-desserts',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, MatIconModule],
  template: `
    <section id="beverages" class="py-20 bg-[#FFF9EE] border-b border-[#F3EBDD]">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <!-- Header -->
        <div class="text-center max-w-3xl mx-auto mb-10">
          <span class="font-cursive text-4xl text-[#C91824] block mb-1">Sweet Temptations</span>
          <h2 class="text-3xl sm:text-5xl font-bold font-serif text-[#151515] uppercase tracking-wide">
            Shakes, Juices & Desserts
          </h2>
          <p class="text-neutral-600 text-sm sm:text-base mt-2 font-light">
            Indulge in velvety shakes made with rich dairy ice cream, imported chocolates, and freshly squeezed orchard juices.
          </p>
        </div>

        <!-- Filter Sub-tabs -->
        <div class="flex items-center justify-center gap-2 mb-12 flex-wrap">
          <button
            type="button"
            (click)="activeSubCategory.set('all')"
            [class]="activeSubCategory() === 'all' ? 'bg-[#C91824] text-white font-bold shadow-xs' : 'bg-[#F3EBDD] text-neutral-700 hover:bg-[#D9B45B]/20 font-medium border border-[#D9B45B]/20'"
            class="px-4 py-2 text-xs sm:text-sm uppercase tracking-wider rounded-xs transition-all cursor-pointer"
          >
            All Drinks & Desserts
          </button>
          <button
            type="button"
            (click)="activeSubCategory.set('ice-cream-shakes')"
            [class]="activeSubCategory() === 'ice-cream-shakes' ? 'bg-[#C91824] text-white font-bold shadow-xs' : 'bg-[#F3EBDD] text-neutral-700 hover:bg-[#D9B45B]/20 font-medium border border-[#D9B45B]/20'"
            class="px-4 py-2 text-xs sm:text-sm uppercase tracking-wider rounded-xs transition-all cursor-pointer"
          >
            Ice Cream Shakes (Rs. 400)
          </button>
          <button
            type="button"
            (click)="activeSubCategory.set('chocolate-shakes')"
            [class]="activeSubCategory() === 'chocolate-shakes' ? 'bg-[#C91824] text-white font-bold shadow-xs' : 'bg-[#F3EBDD] text-neutral-700 hover:bg-[#D9B45B]/20 font-medium border border-[#D9B45B]/20'"
            class="px-4 py-2 text-xs sm:text-sm uppercase tracking-wider rounded-xs transition-all cursor-pointer"
          >
            Chocolate Shakes (Rs. 450)
          </button>
          <button
            type="button"
            (click)="activeSubCategory.set('fresh-shakes')"
            [class]="activeSubCategory() === 'fresh-shakes' ? 'bg-[#C91824] text-white font-bold shadow-xs' : 'bg-[#F3EBDD] text-neutral-700 hover:bg-[#D9B45B]/20 font-medium border border-[#D9B45B]/20'"
            class="px-4 py-2 text-xs sm:text-sm uppercase tracking-wider rounded-xs transition-all cursor-pointer"
          >
            Fresh Milk Shakes (Rs. 300)
          </button>
          <button
            type="button"
            (click)="activeSubCategory.set('ice-cream')"
            [class]="activeSubCategory() === 'ice-cream' ? 'bg-[#C91824] text-white font-bold shadow-xs' : 'bg-[#F3EBDD] text-neutral-700 hover:bg-[#D9B45B]/20 font-medium border border-[#D9B45B]/20'"
            class="px-4 py-2 text-xs sm:text-sm uppercase tracking-wider rounded-xs transition-all cursor-pointer"
          >
            Ice Cream Scoops
          </button>
          <button
            type="button"
            (click)="activeSubCategory.set('fruit-juices')"
            [class]="activeSubCategory() === 'fruit-juices' ? 'bg-[#C91824] text-white font-bold shadow-xs' : 'bg-[#F3EBDD] text-neutral-700 hover:bg-[#D9B45B]/20 font-medium border border-[#D9B45B]/20'"
            class="px-4 py-2 text-xs sm:text-sm uppercase tracking-wider rounded-xs transition-all cursor-pointer"
          >
            Fresh Fruit Juices
          </button>
          <button
            type="button"
            (click)="activeSubCategory.set('mocktails')"
            [class]="activeSubCategory() === 'mocktails' ? 'bg-[#C91824] text-white font-bold shadow-xs' : 'bg-[#F3EBDD] text-neutral-700 hover:bg-[#D9B45B]/20 font-medium border border-[#D9B45B]/20'"
            class="px-4 py-2 text-xs sm:text-sm uppercase tracking-wider rounded-xs transition-all cursor-pointer"
          >
            Mocktails
          </button>
        </div>

        <!-- Cards Grid -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          @for (item of filteredBeverages(); track item.id) {
            <div class="bg-white border border-[#F3EBDD] rounded-sm p-5 shadow-xs hover:shadow-md hover:border-[#C91824]/40 flex flex-col justify-between group transition-all">
              <div>
                <div class="relative aspect-4/3 rounded-sm overflow-hidden mb-4 bg-[#151515]">
                  <img
                    [src]="item.image"
                    [alt]="item.name"
                    class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerpolicy="no-referrer"
                  />
                  @if (item.badge) {
                    <span class="absolute top-2.5 left-2.5 bg-[#151515] text-[#F5B51B] border border-[#F5B51B]/30 text-[10px] font-bold px-2 py-0.5 uppercase tracking-wider rounded-xs">
                      {{ item.badge }}
                    </span>
                  }
                </div>

                <h4 class="text-base font-bold text-[#151515] uppercase font-serif group-hover:text-[#C91824] transition-colors">
                  {{ item.name }}
                </h4>
                @if (item.urduName) {
                  <p class="text-xs font-urdu text-[#7F1018] font-bold mb-1">{{ item.urduName }}</p>
                }
                <p class="text-neutral-500 text-xs line-clamp-2 mb-4 leading-relaxed">{{ item.description }}</p>
              </div>

              <!-- Price & Add -->
              <div>
                @if (item.sizeOptions && item.sizeOptions.length > 0) {
                  <div class="grid grid-cols-2 gap-1 mb-3">
                    @for (opt of item.sizeOptions; track opt.key) {
                      <button
                        type="button"
                        (click)="selectSize(item.id, opt.key)"
                        [class]="getSelectedSize(item.id, item) === opt.key ? 'bg-[#C91824] text-white font-bold shadow-2xs' : 'bg-[#F3EBDD] text-neutral-700 font-medium border border-[#D9B45B]/20'"
                        class="py-1 px-1.5 text-[10px] uppercase rounded-xs flex items-center justify-between cursor-pointer transition-all"
                      >
                        <span>{{ opt.label }}</span>
                        <span class="font-bold">Rs.{{ opt.price }}</span>
                      </button>
                    }
                  </div>
                }

                <div class="flex items-center justify-between gap-2 pt-3 border-t border-neutral-100">
                  <div>
                    <span class="text-[9px] text-neutral-400 uppercase font-bold tracking-wider block">Price</span>
                    <span class="text-base font-bold text-[#C91824] font-serif">
                      Rs. {{ getItemPrice(item) }}
                    </span>
                  </div>

                  <button
                    type="button"
                    (click)="addBeverage(item)"
                    class="bg-[#C91824] hover:bg-[#7F1018] text-white font-bold text-xs uppercase tracking-wider px-3.5 py-2 rounded-xs flex items-center gap-1 shadow-xs transition-all cursor-pointer"
                  >
                    <mat-icon class="text-[16px]!">add_shopping_cart</mat-icon>
                    <span>Add</span>
                  </button>
                </div>
              </div>

            </div>
          }
        </div>

      </div>
    </section>
  `
})
export class BeveragesDesserts {
  cartService = inject(CartService);

  activeSubCategory = signal<string>('all');
  selectedSizes = signal<Record<string, string>>({});

  selectSize(itemId: string, sizeKey: string) {
    this.selectedSizes.update(curr => ({
      ...curr,
      [itemId]: sizeKey
    }));
  }

  getSelectedSize(itemId: string, item: MenuItem): string {
    return this.selectedSizes()[itemId] || item.sizeOptions?.[0]?.key || '';
  }

  getItemPrice(item: MenuItem): number {
    if (item.sizeOptions && item.sizeOptions.length > 0) {
      const sz = this.getSelectedSize(item.id, item);
      const opt = item.sizeOptions.find(o => o.key === sz);
      return opt ? opt.price : item.sizeOptions[0].price;
    }
    return item.price || 0;
  }

  filteredBeverages() {
    const sub = this.activeSubCategory();
    const all = PIZZA_CHEF_MENU.filter(m =>
      m.category === 'ice-cream-shakes' ||
      m.category === 'chocolate-shakes' ||
      m.category === 'fresh-shakes' ||
      m.category === 'ice-cream' ||
      m.category === 'fruit-juices' ||
      m.category === 'mocktails'
    );

    if (sub === 'all') return all;
    return all.filter(m => m.category === sub);
  }

  addBeverage(item: MenuItem) {
    if (item.sizeOptions && item.sizeOptions.length > 0) {
      const sz = this.getSelectedSize(item.id, item);
      const opt = item.sizeOptions.find(o => o.key === sz) || item.sizeOptions[0];
      this.cartService.addItem(item, {
        sizeKey: opt.key,
        sizeLabel: opt.label,
        sizePrice: opt.price,
        quantity: 1
      });
    } else {
      this.cartService.addItem(item, {
        quantity: 1
      });
    }
  }
}
