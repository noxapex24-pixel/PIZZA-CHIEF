import { ChangeDetectionStrategy, Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { CartService } from '../../services/cart.service';
import { NavigationService } from '../../services/navigation.service';
import { MenuService } from '../../services/menu.service';
import {
  MenuItem,
  FAST_FOOD_CATEGORIES,
  FastFoodCategoryKey,
  mapItemToFastFoodCategory
} from '../../data/menu.data';

interface SubCategoryOption {
  id: string;
  label: string;
  count?: number;
}

@Component({
  selector: 'app-dedicated-menu',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, MatIconModule],
  template: `
    <div id="dedicated-menu-view" class="min-h-screen bg-[#FFF9EE] text-[#292929] pb-24">
      
      <!-- Top Sticky Navigation & Breadcrumb Banner -->
      <div class="sticky top-0 z-40 bg-[#151515] text-white border-b border-[#D9B45B]/30 shadow-lg backdrop-blur-md">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
          <div class="flex flex-wrap items-center justify-between gap-3">
            
            <!-- Back to Home & Breadcrumb -->
            <div class="flex items-center gap-3">
              <button
                type="button"
                (click)="navService.goToHome()"
                class="inline-flex items-center gap-1.5 bg-[#292929] hover:bg-[#C91824] text-[#FFF9EE] font-bold text-xs uppercase tracking-wider px-3.5 py-2 rounded-xs border border-white/10 transition-colors cursor-pointer"
                title="Return to Homepage"
              >
                <mat-icon class="text-[16px]!">arrow_back</mat-icon>
                <span>Back to Home</span>
              </button>

              <div class="hidden sm:flex items-center gap-2 text-xs text-neutral-400">
                <span>/</span>
                <span class="text-[#F5B51B] font-bold uppercase tracking-wider">Explore Menu</span>
                <span>/</span>
                <span class="text-white font-medium capitalize">{{ getActiveCategoryMeta().label }}</span>
              </div>
            </div>

            <!-- Active Branch & Delivery Indicator -->
            <div class="flex items-center gap-2 sm:gap-3 text-xs">
              <div class="flex items-center gap-1.5 bg-[#292929] px-3 py-1.5 rounded-xs border border-white/10 text-neutral-300">
                <mat-icon class="text-[#F5B51B] text-[16px]!">place</mat-icon>
                <span class="font-bold text-white">{{ cartService.selectedBranch().name.split('—')[1] || cartService.selectedBranch().area }}</span>
              </div>

              <button
                type="button"
                (click)="cartService.openDrawer()"
                class="bg-[#C91824] hover:bg-[#7F1018] text-white px-3.5 py-1.5 rounded-xs font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 transition-colors cursor-pointer shadow-sm"
              >
                <mat-icon class="text-[16px]!">shopping_cart</mat-icon>
                <span>Cart ({{ cartService.totalItemsCount() }})</span>
              </button>
            </div>

          </div>
        </div>

        <!-- ================= FAST-FOOD HORIZONTAL CATEGORY BAR ================= -->
        <div class="bg-[#0f0f0f] border-t border-white/10 py-2.5 px-4 overflow-x-auto scrollbar-none">
          <div class="max-w-7xl mx-auto flex items-center gap-2 sm:gap-3">
            
            <!-- All Items Tab -->
            <button
              type="button"
              (click)="selectCategory('all')"
              [class]="navService.activeCategory() === 'all' ? 'bg-[#C91824] text-white font-extrabold shadow-md scale-102' : 'bg-[#1e1e1e] text-neutral-300 hover:text-white hover:bg-[#2a2a2a] font-medium border border-white/10'"
              class="flex items-center gap-2 px-4 py-2.5 rounded-xs text-xs sm:text-sm uppercase tracking-wider whitespace-nowrap transition-all duration-200 cursor-pointer shrink-0"
            >
              <mat-icon class="text-[18px]!">restaurant_menu</mat-icon>
              <span>All Items</span>
              <span class="text-[10px] opacity-80 bg-black/30 px-1.5 py-0.5 rounded-xs font-bold">60+</span>
            </button>

            <!-- 6 Core Fast-Food Categories -->
            @for (cat of fastFoodCategories; track cat.key) {
              <button
                type="button"
                (click)="selectCategory(cat.key)"
                [class]="navService.activeCategory() === cat.key ? 'bg-[#C91824] text-white font-extrabold shadow-md scale-102' : 'bg-[#1e1e1e] text-neutral-300 hover:text-white hover:bg-[#2a2a2a] font-medium border border-white/10'"
                class="flex items-center gap-2 px-4 py-2.5 rounded-xs text-xs sm:text-sm uppercase tracking-wider whitespace-nowrap transition-all duration-200 cursor-pointer shrink-0"
              >
                <span class="text-base leading-none">{{ cat.emoji }}</span>
                <span>{{ cat.label }}</span>
              </button>
            }

          </div>
        </div>

      </div>

      <!-- Main Container -->
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        
        <!-- Category Banner & Search Header -->
        <div class="bg-[#F3EBDD] border border-[#D9B45B]/40 rounded-sm p-6 sm:p-8 mb-8 shadow-xs">
          <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            
            <!-- Category Title & Tagline -->
            <div>
              <div class="flex items-center gap-3 mb-1">
                <span class="text-3xl sm:text-4xl">{{ getActiveCategoryMeta().emoji }}</span>
                <div>
                  <h1 class="text-2xl sm:text-4xl font-bold font-serif text-[#151515] uppercase tracking-wide">
                    {{ getActiveCategoryMeta().label }}
                  </h1>
                  @if (getActiveCategoryMeta().urduLabel) {
                    <p class="text-sm font-urdu text-[#7F1018] font-bold">{{ getActiveCategoryMeta().urduLabel }}</p>
                  }
                </div>
              </div>
              <p class="text-neutral-600 text-xs sm:text-sm font-light mt-1 max-w-xl">
                {{ getActiveCategoryMeta().description }}
              </p>
            </div>

            <!-- Search & Filters Container -->
            <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
              
              <!-- Search Bar -->
              <div class="relative w-full sm:w-72">
                <mat-icon class="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400 text-[18px]!">search</mat-icon>
                <input
                  id="dedicated-menu-search-input"
                  type="text"
                  [value]="navService.searchQuery()"
                  (input)="onSearchInput($event)"
                  placeholder="Search in {{ getActiveCategoryMeta().label }}..."
                  class="w-full pl-10 pr-8 py-2.5 bg-white border border-neutral-300 rounded-xs text-xs sm:text-sm font-medium text-[#151515] placeholder:text-neutral-400 focus:outline-hidden focus:border-[#C91824] transition-colors"
                />
                @if (navService.searchQuery()) {
                  <button
                    type="button"
                    (click)="navService.searchQuery.set('')"
                    class="absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-800 cursor-pointer"
                  >
                    <mat-icon class="text-[16px]!">close</mat-icon>
                  </button>
                }
              </div>

              <!-- Spicy Only Toggle Filter -->
              <label class="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neutral-800 cursor-pointer bg-white px-3.5 py-2.5 rounded-xs border border-neutral-300 hover:border-[#C91824] transition-colors shrink-0">
                <input
                  type="checkbox"
                  [checked]="navService.showSpicyOnly()"
                  (change)="navService.showSpicyOnly.set(!navService.showSpicyOnly())"
                  class="w-4 h-4 text-[#C91824] rounded-none focus:ring-[#C91824] cursor-pointer accent-[#C91824]"
                />
                <span class="flex items-center gap-1 text-[#C91824]">
                  <mat-icon class="text-[16px]!">whatshot</mat-icon> Spicy Only
                </span>
              </label>

            </div>

          </div>

          <!-- Subcategory Filter Chips (e.g. Premier vs Regular; Broast vs Wings; Shakes vs Mocktails) -->
          @if (availableSubCategories().length > 1) {
            <div class="mt-6 pt-5 border-t border-neutral-300/60 flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
              <span class="text-[10px] uppercase font-bold text-neutral-600 tracking-wider mr-1 shrink-0">Filter:</span>
              
              @for (sub of availableSubCategories(); track sub.id) {
                <button
                  type="button"
                  (click)="navService.activeSubFilter.set(sub.id)"
                  [class]="navService.activeSubFilter() === sub.id ? 'bg-[#C91824] text-white font-bold shadow-xs' : 'bg-white text-neutral-700 hover:bg-neutral-100 font-medium border border-neutral-300'"
                  class="px-3.5 py-1.5 text-xs uppercase tracking-wider rounded-xs whitespace-nowrap transition-all cursor-pointer shrink-0 flex items-center gap-1.5"
                >
                  <span>{{ sub.label }}</span>
                  @if (sub.count !== undefined) {
                    <span class="text-[10px] opacity-75">({{ sub.count }})</span>
                  }
                </button>
              }
            </div>
          }

        </div>

        <!-- ================= STUFFED CRUST SPECIAL BANNER (WHEN IN PIZZA CATEGORY) ================= -->
        @if (navService.activeCategory() === 'pizza') {
          <div class="mb-8 bg-[#151515] text-white border border-[#7F1018]/50 rounded-sm p-5 sm:p-6 flex flex-col md:flex-row items-center justify-between gap-4 shadow-md">
            <div class="flex items-center gap-3">
              <div class="w-12 h-12 rounded-full bg-[#C91824] flex items-center justify-center shrink-0">
                <mat-icon class="text-[#F5B51B] text-[24px]!">local_pizza</mat-icon>
              </div>
              <div>
                <span class="text-[10px] font-bold text-[#F5B51B] uppercase tracking-widest block">CHEF SPECIAL UPGRADE</span>
                <h3 class="text-lg sm:text-xl font-bold font-serif text-[#FFF9EE] uppercase">
                  Upgrade to Kabab Stuffed or Cheese Stuffed Crust
                </h3>
                <p class="text-xs text-neutral-300 font-light mt-0.5">
                  Available on Medium (+Rs.350), Large (+Rs.450), and Family (+Rs.550) sizes! Click "Customize" on any pizza.
                </p>
              </div>
            </div>

            <div class="flex items-center gap-2 shrink-0">
              <span class="bg-[#292929] text-[#F5B51B] border border-[#F5B51B]/30 px-3 py-1.5 text-xs font-bold uppercase rounded-xs">
                Kabab or Melted Cheese Fill
              </span>
            </div>
          </div>
        }

        <!-- Results Count Bar -->
        <div class="flex items-center justify-between mb-6 pb-2 border-b border-neutral-300/80 text-xs font-semibold text-neutral-600 uppercase tracking-wider">
          <div class="flex items-center gap-2">
            <mat-icon class="text-[#C91824] text-[18px]!">grid_view</mat-icon>
            <span>Showing {{ filteredMenuItems().length }} Product{{ filteredMenuItems().length === 1 ? '' : 's' }}</span>
          </div>

          @if (navService.searchQuery() || navService.showSpicyOnly() || navService.activeSubFilter() !== 'all') {
            <button
              type="button"
              (click)="resetFilters()"
              class="text-[#C91824] hover:text-[#7F1018] font-bold cursor-pointer flex items-center gap-1"
            >
              <mat-icon class="text-[14px]!">refresh</mat-icon>
              <span>Reset Filters</span>
            </button>
          }
        </div>

        <!-- ================= PRODUCT CARDS GRID ================= -->
        @if (filteredMenuItems().length === 0) {
          <div class="text-center py-20 bg-[#F3EBDD] border border-[#D9B45B]/40 p-8 rounded-sm">
            <mat-icon class="text-neutral-400 text-[56px]! mb-3">search_off</mat-icon>
            <h3 class="text-xl font-bold text-[#151515] font-serif uppercase">No Products Found</h3>
            <p class="text-xs sm:text-sm text-neutral-600 mt-1 max-w-md mx-auto">
              We couldn't find any menu items matching your active search or filters. Try adjusting your keywords or category.
            </p>
            <button
              type="button"
              (click)="resetFilters()"
              class="mt-5 bg-[#C91824] hover:bg-[#7F1018] text-white font-bold text-xs uppercase tracking-widest px-6 py-3 rounded-xs shadow-md transition-all cursor-pointer"
            >
              Clear Search & Show All
            </button>
          </div>
        } @else {
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            @for (item of filteredMenuItems(); track item.id) {
              <div class="bg-white rounded-sm border border-[#F3EBDD] hover:border-[#C91824] shadow-xs hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between group">
                
                <!-- Image & Badges -->
                <div class="relative aspect-4/3 overflow-hidden bg-[#151515]">
                  <img
                    [src]="item.image"
                    [alt]="item.name"
                    class="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                    referrerpolicy="no-referrer"
                  />
                  
                  @if (item.badge) {
                    <span class="absolute top-3 left-3 bg-[#151515]/90 text-[#F5B51B] border border-[#F5B51B]/40 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-xs backdrop-blur-xs">
                      {{ item.badge }}
                    </span>
                  }

                  @if (item.spicy) {
                    <span class="absolute top-3 right-3 bg-[#C91824] text-white text-[10px] font-bold px-2 py-0.5 uppercase tracking-wider rounded-xs flex items-center gap-0.5 shadow-xs">
                      <mat-icon class="text-[12px]! w-[12px]! h-[12px]!">whatshot</mat-icon> SPICY
                    </span>
                  }
                </div>

                <!-- Card Body -->
                <div class="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 class="text-base font-bold text-[#151515] uppercase font-serif leading-snug group-hover:text-[#C91824] transition-colors">
                      {{ item.name }}
                    </h3>

                    @if (item.urduName) {
                      <p class="text-xs font-urdu text-[#7F1018] font-bold mb-2">{{ item.urduName }}</p>
                    }

                    <p class="text-neutral-500 text-xs line-clamp-2 leading-relaxed mb-4">
                      {{ item.ingredients || item.description }}
                    </p>
                  </div>

                  <!-- Size & Price Matrix -->
                  <div>
                    
                    <!-- Multi-size Pill Matrix -->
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
                              (click)="selectItemSize(item.id, opt.key)"
                              [class]="getSelectedSize(item.id, item) === opt.key ? 'bg-[#C91824] text-white font-bold shadow-2xs' : 'bg-white text-neutral-700 hover:bg-neutral-100 font-medium border border-neutral-200'"
                              class="py-1 px-1.5 text-[10px] uppercase rounded-xs transition-all flex items-center justify-between cursor-pointer"
                            >
                              <span class="truncate pr-1">{{ opt.label.split(' ')[0] }}</span>
                              <span class="font-bold text-[10px] shrink-0">Rs.{{ opt.price }}</span>
                            </button>
                          }
                        </div>
                      </div>
                    }

                    <!-- Price & Action Buttons -->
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
                            class="bg-transparent hover:bg-[#F3EBDD] text-[#151515] border border-neutral-300 font-bold py-2 px-2.5 text-[11px] uppercase tracking-wider rounded-xs flex items-center gap-1 transition-colors cursor-pointer"
                            title="Customize Crust & Toppings"
                          >
                            <mat-icon class="text-[14px]!">tune</mat-icon>
                            <span class="hidden sm:inline">Customize</span>
                          </button>
                        }

                        <button
                          type="button"
                          (click)="addItemToCart(item)"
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
        }

        <!-- Bottom Return to Home Navigation Bar -->
        <div class="mt-16 pt-8 border-t border-neutral-300/80 flex flex-col sm:flex-row items-center justify-between gap-4">
          <button
            type="button"
            (click)="navService.goToHome()"
            class="inline-flex items-center gap-2 text-neutral-700 hover:text-[#C91824] font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
          >
            <mat-icon class="text-[18px]!">arrow_back</mat-icon>
            <span>Back to Main Homepage</span>
          </button>

          <div class="flex items-center gap-3">
            <button
              type="button"
              (click)="scrollToTop()"
              class="inline-flex items-center gap-1.5 bg-[#F3EBDD] hover:bg-[#D9B45B]/30 text-neutral-800 font-bold text-xs uppercase tracking-wider px-4 py-2 rounded-xs border border-[#D9B45B]/30 transition-colors cursor-pointer"
            >
              <mat-icon class="text-[16px]!">arrow_upward</mat-icon>
              <span>Back to Top</span>
            </button>

            <button
              type="button"
              (click)="cartService.openDrawer()"
              class="inline-flex items-center gap-2 bg-[#C91824] hover:bg-[#7F1018] text-white font-bold text-xs uppercase tracking-widest px-6 py-2.5 rounded-xs shadow-md transition-all cursor-pointer"
            >
              <mat-icon class="text-[18px]!">shopping_cart</mat-icon>
              <span>Review Cart & Checkout</span>
            </button>
          </div>
        </div>

      </div>

    </div>
  `
})
export class DedicatedMenu {
  cartService = inject(CartService);
  navService = inject(NavigationService);
  menuService = inject(MenuService);

  fastFoodCategories = FAST_FOOD_CATEGORIES;
  selectedSizes = signal<Record<string, string>>({});

  selectCategory(categoryKey: FastFoodCategoryKey) {
    this.navService.activeCategory.set(categoryKey);
    this.navService.activeSubFilter.set('all');
  }

  onSearchInput(event: Event) {
    const val = (event.target as HTMLInputElement).value;
    this.navService.searchQuery.set(val);
  }

  resetFilters() {
    this.navService.searchQuery.set('');
    this.navService.showSpicyOnly.set(false);
    this.navService.activeSubFilter.set('all');
  }

  getActiveCategoryMeta() {
    const current = this.navService.activeCategory();
    if (current === 'all') {
      return {
        key: 'all' as FastFoodCategoryKey,
        label: 'Complete Menu',
        urduLabel: 'تمام کھانے اور مشروبات',
        emoji: '🍽️',
        icon: 'restaurant_menu',
        description: 'Explore all fresh artisanal pizzas, crispy burgers, broast chicken, loaded sides, drinks & deals.'
      };
    }
    const found = FAST_FOOD_CATEGORIES.find(c => c.key === current);
    return found || FAST_FOOD_CATEGORIES[0];
  }

  availableSubCategories = computed<SubCategoryOption[]>(() => {
    const cat = this.navService.activeCategory();
    if (cat === 'pizza') {
      return [
        { id: 'all', label: 'All Pizzas' },
        { id: 'premier-pizza', label: 'Premier Flavors' },
        { id: 'regular-pizza', label: 'Regular Flavors' }
      ];
    }
    if (cat === 'chicken') {
      return [
        { id: 'all', label: 'All Chicken' },
        { id: 'fried', label: 'Fried Broast' },
        { id: 'wings', label: 'Wings (Hot/BBQ/Honey)' }
      ];
    }
    if (cat === 'sides') {
      return [
        { id: 'all', label: 'All Sides' },
        { id: 'loaded-fries', label: 'Loaded Fries' },
        { id: 'rolls-wraps', label: 'Rolls & Wraps' },
        { id: 'pastas-sandwiches', label: 'Pastas & Sandwiches' },
        { id: 'platters', label: 'Platters' },
        { id: 'starters', label: 'Starters' },
        { id: 'sauces', label: 'Sauces' }
      ];
    }
    if (cat === 'drinks') {
      return [
        { id: 'all', label: 'All Beverages' },
        { id: 'ice-cream-shakes', label: 'Ice Cream Shakes' },
        { id: 'chocolate-shakes', label: 'Chocolate Shakes' },
        { id: 'fresh-shakes', label: 'Fresh Milk Shakes' },
        { id: 'fruit-juices', label: 'Fruit Juices' },
        { id: 'mocktails', label: 'Mocktails' },
        { id: 'ice-cream', label: 'Ice Cream' }
      ];
    }
    if (cat === 'deals') {
      return [
        { id: 'all', label: 'All Deals' },
        { id: 'value-deals', label: 'Deals 1–11' },
        { id: 'midnight-deals', label: 'Midnight Pairs' }
      ];
    }
    return [{ id: 'all', label: 'All' }];
  });

  filteredMenuItems = computed<MenuItem[]>(() => {
    const activeCat = this.navService.activeCategory();
    const subFilter = this.navService.activeSubFilter();
    const query = this.navService.searchQuery().toLowerCase().trim();
    const spicyOnly = this.navService.showSpicyOnly();

    return this.menuService.menuItems().filter(item => {
      // Fast food category matching
      if (activeCat !== 'all') {
        const itemFastFoodCat = mapItemToFastFoodCategory(item);
        if (itemFastFoodCat !== activeCat) {
          return false;
        }
      }

      // Sub-filter matching
      if (subFilter !== 'all') {
        if (activeCat === 'pizza' && item.category !== subFilter) {
          return false;
        }
        if (activeCat === 'chicken') {
          if (subFilter === 'wings' && !item.name.toLowerCase().includes('wing')) {
            return false;
          }
          if (subFilter === 'fried' && item.name.toLowerCase().includes('wing')) {
            return false;
          }
        }
        if (activeCat === 'sides' && item.category !== subFilter) {
          return false;
        }
        if (activeCat === 'drinks' && item.category !== subFilter) {
          return false;
        }
        if (activeCat === 'deals') {
          if (subFilter === 'midnight-deals' && item.category !== 'midnight-deals') {
            return false;
          }
          if (subFilter === 'value-deals' && item.category === 'midnight-deals') {
            return false;
          }
        }
      }

      // Spicy Only filter
      if (spicyOnly && !item.spicy) {
        return false;
      }

      // Search Query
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

  isPizza(item: MenuItem): boolean {
    return item.category === 'premier-pizza' || item.category === 'regular-pizza';
  }

  selectItemSize(itemId: string, sizeKey: string) {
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

  addItemToCart(item: MenuItem) {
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

  scrollToTop() {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }
}
