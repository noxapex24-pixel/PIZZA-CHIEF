import { ChangeDetectionStrategy, Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { CartService } from '../../services/cart.service';
import { MenuItem, CATEGORIES_LIST, PIZZA_CHEF_MENU } from '../../data/menu.data';

@Component({
  selector: 'app-menu-section',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, MatIconModule],
  template: `
    <section id="menu" class="py-20 bg-[#FFF9EE] border-b border-[#F3EBDD]">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <!-- Header -->
        <div class="text-center max-w-3xl mx-auto mb-10">
          <span class="font-cursive text-4xl text-[#C91824] block mb-1">Culinary Selection</span>
          <h2 class="text-3xl sm:text-5xl font-bold font-serif text-[#151515] uppercase tracking-wide">
            Explore Full Menu
          </h2>
          <p class="text-neutral-600 text-sm sm:text-base mt-2 font-light">
            Order online with swift hot delivery across Kharian City, Kotla Road & Gulyana.
          </p>
        </div>

        <!-- Search & Filter Controls Bar -->
        <div class="mb-10 flex flex-col md:flex-row items-center justify-between gap-4 bg-[#F3EBDD] p-4 rounded-sm border border-[#D9B45B]/30">
          
          <!-- Search input -->
          <div class="relative w-full md:w-88">
            <mat-icon class="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400 text-[20px]!">search</mat-icon>
            <input
              id="menu-search-input"
              type="text"
              [value]="searchQuery()"
              (input)="onSearchInput($event)"
              placeholder="Search burgers, wings, platters, shakes..."
              class="w-full pl-10 pr-4 py-2.5 bg-white border border-neutral-200 rounded-xs text-xs sm:text-sm font-medium text-neutral-900 placeholder:text-neutral-400 focus:outline-hidden focus:border-[#C91824] transition-all"
            />
            @if (searchQuery()) {
              <button
                (click)="searchQuery.set('')"
                class="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-900 cursor-pointer"
              >
                <mat-icon class="text-[16px]!">close</mat-icon>
              </button>
            }
          </div>

          <!-- Spicy Filter Toggle & Results Count -->
          <div class="flex items-center justify-between w-full md:w-auto gap-4">
            <label class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-800 cursor-pointer bg-white px-3.5 py-2 rounded-xs border border-neutral-200">
              <input
                type="checkbox"
                [checked]="showSpicyOnly()"
                (change)="showSpicyOnly.set(!showSpicyOnly())"
                class="w-4 h-4 text-[#C91824] rounded-none focus:ring-[#C91824] cursor-pointer accent-[#C91824]"
              />
              <span class="flex items-center gap-1 text-[#C91824] font-bold">
                <mat-icon class="text-[16px]!">whatshot</mat-icon> Spicy Only
              </span>
            </label>

            <span class="text-xs font-medium text-neutral-600 uppercase tracking-wider">
              {{ filteredItems().length }} items found
            </span>
          </div>

        </div>

        <!-- Category Horizontal Scroll Pills -->
        <div class="flex items-center gap-2 overflow-x-auto pb-4 mb-10 scrollbar-none">
          <button
            type="button"
            (click)="selectedCategory.set('all')"
            [class]="selectedCategory() === 'all' ? 'bg-[#C91824] text-white font-bold shadow-xs' : 'bg-[#F3EBDD] text-neutral-700 hover:bg-[#D9B45B]/20 font-medium border border-[#D9B45B]/20'"
            class="flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm uppercase tracking-wider whitespace-nowrap rounded-xs transition-all cursor-pointer shrink-0"
          >
            <mat-icon class="text-[18px]!">apps</mat-icon>
            <span>All Items</span>
          </button>

          @for (cat of categories; track cat.id) {
            <button
              type="button"
              (click)="selectedCategory.set(cat.id)"
              [class]="selectedCategory() === cat.id ? 'bg-[#C91824] text-white font-bold shadow-xs' : 'bg-[#F3EBDD] text-neutral-700 hover:bg-[#D9B45B]/20 font-medium border border-[#D9B45B]/20'"
              class="flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm uppercase tracking-wider whitespace-nowrap rounded-xs transition-all cursor-pointer shrink-0"
            >
              <mat-icon class="text-[18px]!">{{ cat.icon }}</mat-icon>
              <span>{{ cat.label }}</span>
            </button>
          }
        </div>

        <!-- Food Items Grid -->
        @if (filteredItems().length === 0) {
          <div class="text-center py-16 bg-[#F3EBDD] border border-[#D9B45B]/30 p-8 rounded-sm">
            <mat-icon class="text-neutral-400 text-[48px]! mb-2">search_off</mat-icon>
            <h3 class="text-lg font-bold text-[#151515] font-serif uppercase">No menu items found</h3>
            <p class="text-xs text-neutral-600 mt-1">Try changing your search query or selected category.</p>
            <button
              (click)="resetFilters()"
              class="mt-4 bg-[#C91824] hover:bg-[#7F1018] text-white font-bold text-xs uppercase tracking-widest px-4 py-2 rounded-xs transition-all cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        } @else {
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            @for (item of filteredItems(); track item.id) {
              <div class="bg-white border border-[#F3EBDD] rounded-sm shadow-xs hover:shadow-md hover:border-[#C91824]/40 transition-all overflow-hidden flex flex-col justify-between group">
                
                <!-- Image Box -->
                <div class="relative aspect-4/3 overflow-hidden bg-[#151515]">
                  <img
                    [src]="item.image"
                    [alt]="item.name"
                    class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerpolicy="no-referrer"
                  />
                  
                  @if (item.badge) {
                    <span class="absolute top-3 left-3 bg-[#151515] text-[#F5B51B] border border-[#F5B51B]/30 text-[10px] font-bold px-2.5 py-0.5 uppercase tracking-widest rounded-xs">
                      {{ item.badge }}
                    </span>
                  }

                  @if (item.spicy) {
                    <span class="absolute top-3 right-3 bg-[#C91824] text-white text-[10px] font-bold px-2 py-0.5 rounded-xs flex items-center gap-0.5">
                      <mat-icon class="text-[12px]! w-[12px]! h-[12px]!">whatshot</mat-icon> SPICY
                    </span>
                  }
                </div>

                <!-- Info Body -->
                <div class="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 class="text-base font-bold text-[#151515] leading-snug group-hover:text-[#C91824] transition-colors uppercase font-serif">
                      {{ item.name }}
                    </h4>
                    
                    @if (item.urduName) {
                      <p class="text-xs font-urdu text-[#7F1018] font-bold mb-1.5">{{ item.urduName }}</p>
                    }

                    <p class="text-neutral-500 text-xs line-clamp-2 leading-relaxed mb-4">
                      {{ item.description }}
                    </p>
                  </div>

                  <!-- Price & Add Button -->
                  <div>
                    
                    <!-- Multi-size selection (e.g. wings 5/10 pcs, fries reg/jumbo, juice reg/special) -->
                    @if (item.sizeOptions && item.sizeOptions.length > 0) {
                      <div class="grid grid-cols-2 gap-1.5 mb-3">
                        @for (opt of item.sizeOptions; track opt.key) {
                          <button
                            type="button"
                            (click)="selectItemSize(item.id, opt.key)"
                            [class]="getSelectedItemSize(item.id, item) === opt.key ? 'bg-[#C91824] text-white font-bold shadow-2xs' : 'bg-[#F3EBDD] text-neutral-700 hover:bg-[#D9B45B]/20 font-medium border border-[#D9B45B]/20'"
                            class="py-1 px-2 text-[11px] rounded-xs flex items-center justify-between cursor-pointer transition-all"
                          >
                            <span>{{ opt.label }}</span>
                            <span class="font-bold text-[10px]">Rs.{{ opt.price }}</span>
                          </button>
                        }
                      </div>
                    }

                    <div class="flex items-center justify-between gap-2 pt-3 border-t border-neutral-100">
                      <div>
                        <span class="text-[10px] text-neutral-400 font-bold uppercase tracking-wider block">Price</span>
                        <span class="text-lg font-bold text-[#C91824] font-serif">
                          Rs. {{ getActivePrice(item) }}
                        </span>
                      </div>

                      <button
                        type="button"
                        (click)="addItemToCart(item)"
                        class="inline-flex items-center gap-1 bg-[#C91824] hover:bg-[#7F1018] text-white font-bold text-xs uppercase tracking-wider px-3.5 py-2 rounded-xs shadow-xs transition-all cursor-pointer"
                      >
                        <mat-icon class="text-[16px]!">add_shopping_cart</mat-icon>
                        <span>Add</span>
                      </button>
                    </div>

                  </div>
                </div>

              </div>
            }
          </div>
        }

      </div>
    </section>
  `
})
export class MenuSection {
  cartService = inject(CartService);

  categories = CATEGORIES_LIST;
  selectedCategory = signal<string>('all');
  searchQuery = signal<string>('');
  showSpicyOnly = signal<boolean>(false);
  selectedItemSizes = signal<Record<string, string>>({});

  onSearchInput(event: Event) {
    const val = (event.target as HTMLInputElement).value;
    this.searchQuery.set(val);
  }

  resetFilters() {
    this.selectedCategory.set('all');
    this.searchQuery.set('');
    this.showSpicyOnly.set(false);
  }

  selectItemSize(itemId: string, sizeKey: string) {
    this.selectedItemSizes.update(curr => ({
      ...curr,
      [itemId]: sizeKey
    }));
  }

  getSelectedItemSize(itemId: string, item: MenuItem): string {
    if (this.selectedItemSizes()[itemId]) {
      return this.selectedItemSizes()[itemId];
    }
    return item.sizeOptions?.[0]?.key || '';
  }

  getActivePrice(item: MenuItem): number {
    if (item.sizeOptions && item.sizeOptions.length > 0) {
      const selectedKey = this.getSelectedItemSize(item.id, item);
      const opt = item.sizeOptions.find(o => o.key === selectedKey);
      return opt ? opt.price : item.sizeOptions[0].price;
    }
    return item.price || 0;
  }

  filteredItems = computed(() => {
    const cat = this.selectedCategory();
    const query = this.searchQuery().toLowerCase().trim();
    const spicyOnly = this.showSpicyOnly();

    return PIZZA_CHEF_MENU.filter(item => {
      // Exclude special promos from generic list as they have prominent dedicated banners
      if (item.isSpecialPromo) return false;

      // Category matching
      if (cat !== 'all' && item.category !== cat) {
        return false;
      }

      // Spicy filter
      if (spicyOnly && !item.spicy) {
        return false;
      }

      // Search query
      if (query) {
        const matchesName = item.name.toLowerCase().includes(query);
        const matchesUrdu = item.urduName?.toLowerCase().includes(query);
        const matchesDesc = item.description?.toLowerCase().includes(query);
        const matchesIng = item.ingredients?.toLowerCase().includes(query);
        if (!matchesName && !matchesUrdu && !matchesDesc && !matchesIng) {
          return false;
        }
      }

      return true;
    });
  });

  addItemToCart(item: MenuItem) {
    if (item.sizeOptions && item.sizeOptions.length > 0) {
      const selectedKey = this.getSelectedItemSize(item.id, item);
      const opt = item.sizeOptions.find(o => o.key === selectedKey) || item.sizeOptions[0];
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
