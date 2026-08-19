import { ChangeDetectionStrategy, Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { CartService } from '../../services/cart.service';
import { NavigationService } from '../../services/navigation.service';
import { MenuService } from '../../services/menu.service';
import { MenuItem, FEATURED_SIGNATURE_ITEMS } from '../../data/menu.data';

@Component({
  selector: 'app-featured-menu',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, MatIconModule],
  template: `
    <section id="featured" class="py-16 sm:py-20 bg-[#FFF9EE] border-b border-[#F3EBDD]">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <!-- Header -->
        <div class="text-center max-w-3xl mx-auto mb-12">
          <div class="inline-flex items-center gap-2 bg-[#F3EBDD] text-[#C91824] px-3 py-1 rounded-xs text-xs font-bold uppercase tracking-widest mb-2 border border-[#D9B45B]/30">
            <mat-icon class="text-[16px]!">star</mat-icon>
            <span>Customer Favorites</span>
          </div>
          <h2 class="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-[#151515] uppercase tracking-wide">
            Featured Specials & Best Sellers
          </h2>
          <p class="text-neutral-600 text-sm sm:text-base mt-2 font-light">
            Our most loved signature recipes freshly prepared daily with premium ingredients and authentic spices.
          </p>
        </div>

        <!-- Featured Products Grid (8 Premium Cards) -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
          @for (item of featuredProducts(); track item.id) {
            <div class="bg-white rounded-sm border border-[#F3EBDD] hover:border-[#C91824] shadow-xs hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between group">
              
              <!-- Image & Badges -->
              <div class="relative aspect-4/3 overflow-hidden bg-[#151515]">
                <img
                  [src]="item.image"
                  [alt]="item.name"
                  class="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                  referrerpolicy="no-referrer"
                />
                
                <!-- Category / Signature Badge -->
                <span class="absolute top-3 left-3 bg-[#151515]/90 text-[#F5B51B] border border-[#F5B51B]/40 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-xs backdrop-blur-xs">
                  {{ getFeaturedBadge(item.id) || item.badge || 'Chef Special' }}
                </span>

                @if (item.spicy) {
                  <span class="absolute top-3 right-3 bg-[#C91824] text-white text-[10px] font-bold px-2 py-0.5 uppercase tracking-wider rounded-xs flex items-center gap-0.5 shadow-xs">
                    <mat-icon class="text-[12px]! w-[12px]! h-[12px]!">whatshot</mat-icon> SPICY
                  </span>
                }
              </div>

              <!-- Content Body -->
              <div class="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div class="flex items-baseline justify-between gap-2 mb-1">
                    <h3 class="text-base font-bold text-[#151515] uppercase font-serif leading-snug group-hover:text-[#C91824] transition-colors">
                      {{ item.name }}
                    </h3>
                  </div>

                  @if (item.urduName) {
                    <p class="text-xs font-urdu text-[#7F1018] font-bold mb-2">{{ item.urduName }}</p>
                  }

                  <p class="text-neutral-500 text-xs line-clamp-2 leading-relaxed mb-4">
                    {{ item.ingredients || item.description }}
                  </p>
                </div>

                <!-- Size / Pricing / Actions -->
                <div>
                  <!-- Size selection if available -->
                  @if (item.sizeOptions && item.sizeOptions.length > 0) {
                    <div class="bg-[#F3EBDD]/60 border border-[#D9B45B]/30 rounded-xs p-2 mb-3">
                      <div class="text-[9px] font-bold text-neutral-600 uppercase tracking-widest mb-1 flex items-center justify-between">
                        <span>Select Size</span>
                        <span class="text-[#C91824] font-bold">Live Price</span>
                      </div>
                      <div class="grid grid-cols-2 gap-1">
                        @for (opt of item.sizeOptions; track opt.key) {
                          <button
                            type="button"
                            (click)="selectSize(item.id, opt.key)"
                            [class]="getSelectedSize(item.id, item) === opt.key ? 'bg-[#C91824] text-white font-bold shadow-2xs' : 'bg-white text-neutral-700 hover:bg-neutral-100 font-medium border border-neutral-200'"
                            class="py-1 px-1.5 text-[10px] uppercase rounded-xs transition-all flex items-center justify-between cursor-pointer"
                          >
                            <span>{{ opt.label.split(' ')[0] }}</span>
                            <span class="font-bold">Rs.{{ opt.price }}</span>
                          </button>
                        }
                      </div>
                    </div>
                  }

                  <!-- Actions: Add to Cart + Customize (if pizza) -->
                  <div class="flex items-center justify-between gap-2 pt-2 border-t border-neutral-100">
                    <div>
                      <span class="text-[9px] text-neutral-400 font-bold uppercase tracking-wider block">Price</span>
                      <span class="text-lg font-bold text-[#C91824] font-serif">
                        Rs. {{ getActivePrice(item) }}
                      </span>
                    </div>

                    <div class="flex items-center gap-1.5">
                      @if (isPizza(item)) {
                        <button
                          type="button"
                          (click)="openCustomizer(item)"
                          class="bg-transparent hover:bg-[#F3EBDD] text-[#151515] border border-neutral-300 font-bold py-2 px-2 text-[11px] uppercase tracking-wider rounded-xs flex items-center gap-1 transition-colors cursor-pointer"
                          title="Customize Crust & Toppings"
                        >
                          <mat-icon class="text-[14px]!">tune</mat-icon>
                        </button>
                      }

                      <button
                        type="button"
                        (click)="addToCart(item)"
                        class="bg-[#C91824] hover:bg-[#7F1018] text-white font-bold text-xs uppercase tracking-wider px-3.5 py-2 rounded-xs flex items-center gap-1 shadow-xs hover:shadow-md transition-all cursor-pointer"
                      >
                        <mat-icon class="text-[16px]!">add_shopping_cart</mat-icon>
                        <span>Add</span>
                      </button>
                    </div>
                  </div>

                </div>
              </div>

            </div>
          }
        </div>

        <!-- ================= PROMINENT EXPLORE MENU CTA BANNER ================= -->
        <div class="bg-[#151515] text-white rounded-sm border-2 border-[#7F1018] shadow-2xl p-6 sm:p-10 relative overflow-hidden">
          <!-- Background glow accent -->
          <div class="absolute -right-20 -bottom-20 w-80 h-80 bg-[#C91824]/20 rounded-full blur-3xl pointer-events-none"></div>
          
          <div class="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
            <div class="max-w-2xl">
              <div class="inline-flex items-center gap-2 bg-[#292929] text-[#F5B51B] text-[11px] font-bold px-3.5 py-1 uppercase tracking-widest border border-[#F5B51B]/40 rounded-xs mb-3">
                <mat-icon class="text-[16px]!">restaurant_menu</mat-icon>
                <span>60+ Artisanal Recipes</span>
              </div>
              
              <h3 class="text-2xl sm:text-4xl font-bold font-serif text-[#FFF9EE] uppercase tracking-wide leading-tight">
                Want to explore the entire menu?
              </h3>
              
              <p class="text-neutral-300 text-sm sm:text-base mt-2 font-light">
                Browse our complete collection of Premier Pizzas, Stuffed Crusts, Crispy Zinger Burgers, Hot Wings, Broast, Loaded Fries, Pastas, Ice Cream Shakes, and Family Deals.
              </p>
            </div>

            <!-- Big Explore Menu Action Button -->
            <div class="flex flex-col sm:flex-row items-center gap-4 shrink-0">
              <button
                id="homepage-explore-menu-banner-btn"
                type="button"
                (click)="navService.openMenu('all')"
                class="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#C91824] hover:bg-[#7F1018] text-white font-bold text-sm sm:text-base uppercase tracking-widest px-8 py-4 rounded-xs shadow-xl hover:shadow-[#C91824]/40 transition-all duration-300 cursor-pointer group"
              >
                <span>Explore Full Menu</span>
                <mat-icon class="text-[#F5B51B] group-hover:text-white group-hover:translate-x-1.5 transition-transform text-[22px]!">arrow_forward</mat-icon>
              </button>

              <button
                id="homepage-deals-banner-btn"
                type="button"
                (click)="navService.openMenu('deals')"
                class="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#F5B51B] hover:bg-[#D9B45B] text-[#151515] font-extrabold text-xs sm:text-sm uppercase tracking-widest px-6 py-4 rounded-xs shadow-lg transition-all duration-300 cursor-pointer"
              >
                <mat-icon class="text-[18px]!">stars</mat-icon>
                <span>View Deals 1–11</span>
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  `
})
export class FeaturedMenu {
  cartService = inject(CartService);
  navService = inject(NavigationService);
  menuService = inject(MenuService);

  selectedSizes = signal<Record<string, string>>({});

  featuredProducts = computed<MenuItem[]>(() => {
    const all = this.menuService.menuItems();
    const list: MenuItem[] = [];
    for (const f of FEATURED_SIGNATURE_ITEMS) {
      const item = all.find(m => m.id === f.id);
      if (item) {
        list.push(item);
      }
    }
    // Fallback if list is small
    if (list.length < 4 && all.length > 0) {
      return all.slice(0, 8);
    }
    return list;
  });

  getFeaturedBadge(id: string): string {
    const match = FEATURED_SIGNATURE_ITEMS.find(f => f.id === id);
    return match?.badge || '';
  }

  isPizza(item: MenuItem): boolean {
    return item.category === 'premier-pizza' || item.category === 'regular-pizza';
  }

  selectSize(itemId: string, sizeKey: string) {
    this.selectedSizes.update(curr => ({
      ...curr,
      [itemId]: sizeKey
    }));
  }

  getSelectedSize(itemId: string, item: MenuItem): string {
    return this.selectedSizes()[itemId] || item.sizeOptions?.[0]?.key || '';
  }

  getActivePrice(item: MenuItem): number {
    if (item.sizeOptions && item.sizeOptions.length > 0) {
      const szKey = this.getSelectedSize(item.id, item);
      const opt = item.sizeOptions.find(o => o.key === szKey);
      return opt ? opt.price : item.sizeOptions[0].price;
    }
    return item.price || 0;
  }

  openCustomizer(item: MenuItem) {
    this.navService.openCustomizer(item);
  }

  addToCart(item: MenuItem) {
    if (item.sizeOptions && item.sizeOptions.length > 0) {
      const szKey = this.getSelectedSize(item.id, item);
      const opt = item.sizeOptions.find(o => o.key === szKey) || item.sizeOptions[0];
      this.cartService.addItem(item, {
        sizeKey: opt.key,
        sizeLabel: opt.label,
        sizePrice: opt.price,
        quantity: 1
      });
    } else {
      this.cartService.addItem(item, {
        sizePrice: item.price,
        quantity: 1
      });
    }
  }
}
