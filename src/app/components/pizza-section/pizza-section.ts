import { ChangeDetectionStrategy, Component, inject, signal, computed, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { CartService } from '../../services/cart.service';
import { MenuItem, PIZZA_CHEF_MENU } from '../../data/menu.data';

@Component({
  selector: 'app-pizza-section',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, MatIconModule],
  template: `
    <section id="pizzas" class="py-20 bg-[#FFF9EE] border-b border-[#F3EBDD]">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <!-- Header -->
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span class="font-cursive text-4xl text-[#C91824] block mb-1">Artisanal Dough</span>
            <h2 class="text-3xl sm:text-5xl font-bold font-serif text-[#151515] uppercase tracking-wide">
              Fresh Baked Pizzas
            </h2>
            <p class="text-neutral-600 text-sm sm:text-base mt-1 font-light">
              Made with daily kneaded dough, premium 100% mozzarella, and rich authentic toppings.
            </p>
          </div>

          <!-- Tab switch: Premier Flavors vs Regular Flavors -->
          <div class="flex items-center bg-[#F3EBDD] p-1 rounded-sm border border-[#D9B45B]/30 shadow-xs self-start md:self-auto">
            <button
              id="pizza-tab-premier"
              (click)="activePizzaTab.set('premier')"
              [class]="activePizzaTab() === 'premier' ? 'bg-[#C91824] text-white font-bold shadow-sm' : 'text-neutral-700 hover:text-neutral-900 font-medium'"
              class="flex items-center gap-1.5 px-5 py-2.5 text-xs uppercase tracking-wider rounded-xs transition-all cursor-pointer"
            >
              <mat-icon class="text-[16px]!">stars</mat-icon>
              <span>Premier Flavors</span>
            </button>
            <button
              id="pizza-tab-regular"
              (click)="activePizzaTab.set('regular')"
              [class]="activePizzaTab() === 'regular' ? 'bg-[#C91824] text-white font-bold shadow-sm' : 'text-neutral-700 hover:text-neutral-900 font-medium'"
              class="flex items-center gap-1.5 px-5 py-2.5 text-xs uppercase tracking-wider rounded-xs transition-all cursor-pointer"
            >
              <mat-icon class="text-[16px]!">local_pizza</mat-icon>
              <span>Regular Flavors</span>
            </button>
          </div>
        </div>

        <!-- STUFFED CRUST UPGRADE BANNER -->
        <div class="mb-12 bg-[#151515] text-white border border-[#7F1018]/50 rounded-sm shadow-xl p-6 sm:p-8 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div class="space-y-1 text-center lg:text-left">
            <div class="text-[#F5B51B] text-xs font-bold uppercase tracking-widest">
              UPGRADE YOUR CRUST
            </div>
            <h3 class="text-2xl sm:text-4xl font-bold font-serif text-[#FFF9EE] uppercase tracking-wide">
              Stuffed Crust <span class="text-[#F5B51B]">Special Addon</span>
            </h3>
            <p class="text-xs sm:text-sm text-neutral-300 font-light italic">
              "The real secret lies in the crust!" Fill your crust with succulent Kabab or pure melted Cheese.
            </p>
          </div>

          <!-- Stuffed Crust Pricing Pills -->
          <div class="flex flex-wrap items-center justify-center gap-3">
            <div class="bg-[#292929] border border-[#F5B51B]/40 px-4 py-2.5 rounded-sm text-center">
              <span class="text-[10px] uppercase tracking-widest text-[#F5B51B] font-bold block">Medium (10")</span>
              <span class="text-base font-bold text-[#FFF9EE] font-serif">+ Rs. 350</span>
            </div>
            <div class="bg-[#292929] border border-[#F5B51B]/40 px-4 py-2.5 rounded-sm text-center">
              <span class="text-[10px] uppercase tracking-widest text-[#F5B51B] font-bold block">Large (13")</span>
              <span class="text-base font-bold text-[#FFF9EE] font-serif">+ Rs. 450</span>
            </div>
            <div class="bg-[#292929] border border-[#F5B51B]/40 px-4 py-2.5 rounded-sm text-center">
              <span class="text-[10px] uppercase tracking-widest text-[#F5B51B] font-bold block">Family (17")</span>
              <span class="text-base font-bold text-[#FFF9EE] font-serif">+ Rs. 550</span>
            </div>
          </div>
        </div>

        <!-- Pizza Cards Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          @for (pizza of currentPizzas(); track pizza.id) {
            <div class="bg-white rounded-sm border border-[#F3EBDD] shadow-xs hover:shadow-md hover:border-[#C91824]/50 overflow-hidden flex flex-col justify-between group transition-all">
              
              <!-- Image & Badges -->
              <div class="relative aspect-4/3 overflow-hidden bg-[#151515]">
                <img
                  [src]="pizza.image"
                  [alt]="pizza.name"
                  class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerpolicy="no-referrer"
                />
                
                @if (pizza.badge) {
                  <span class="absolute top-3 left-3 bg-[#151515] text-[#F5B51B] border border-[#F5B51B]/30 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-xs">
                    {{ pizza.badge }}
                  </span>
                }
                
                @if (pizza.spicy) {
                  <span class="absolute top-3 right-3 bg-[#C91824] text-white text-[10px] font-bold px-2 py-0.5 uppercase tracking-wider rounded-xs flex items-center gap-0.5">
                    <mat-icon class="text-[12px]! w-[12px]! h-[12px]!">whatshot</mat-icon> SPICY
                  </span>
                }
              </div>

              <!-- Body Details -->
              <div class="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div class="flex items-baseline justify-between gap-2 mb-1">
                    <h4 class="text-base font-bold text-[#151515] uppercase font-serif leading-tight group-hover:text-[#C91824] transition-colors">
                      {{ pizza.name }}
                    </h4>
                  </div>
                  
                  @if (pizza.urduName) {
                    <p class="text-xs font-urdu text-[#7F1018] font-bold mb-2">{{ pizza.urduName }}</p>
                  }

                  <p class="text-neutral-500 text-xs line-clamp-2 leading-relaxed mb-4">
                    {{ pizza.ingredients || pizza.description }}
                  </p>
                </div>

                <!-- Size & Price Selection Matrix -->
                <div>
                  <div class="bg-[#F3EBDD]/60 border border-[#D9B45B]/30 rounded-sm p-2.5 mb-3">
                    <div class="text-[10px] font-bold text-neutral-700 uppercase tracking-widest mb-1.5 flex items-center justify-between">
                      <span>Select Size</span>
                      <span class="text-[#C91824] font-bold">Live Price</span>
                    </div>

                    <div class="grid grid-cols-2 gap-1.5">
                      @for (opt of pizza.sizeOptions; track opt.key) {
                        <button
                          type="button"
                          (click)="selectPizzaSize(pizza.id, opt.key)"
                          [class]="getSelectedSize(pizza.id, pizza) === opt.key ? 'bg-[#C91824] text-white font-bold shadow-xs' : 'bg-white text-neutral-700 hover:bg-neutral-100 font-medium border border-neutral-200'"
                          class="py-1.5 px-2 text-[10px] uppercase rounded-xs transition-all flex flex-col items-center justify-center cursor-pointer"
                        >
                          <span class="leading-none">{{ opt.label }}</span>
                          <span class="text-[9px] opacity-90 mt-0.5">Rs. {{ opt.price }}</span>
                        </button>
                      }
                    </div>
                  </div>

                  <!-- Actions: Quick Add + Customize -->
                  <div class="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      (click)="openCustomizer(pizza)"
                      class="bg-transparent hover:bg-[#F3EBDD] text-[#151515] border border-neutral-300 font-bold py-2 px-1 text-[11px] uppercase tracking-wider rounded-xs flex items-center justify-center gap-1 transition-colors cursor-pointer"
                    >
                      <mat-icon class="text-[14px]!">tune</mat-icon>
                      <span>Customize</span>
                    </button>

                    <button
                      type="button"
                      (click)="quickAddPizza(pizza)"
                      class="bg-[#C91824] hover:bg-[#7F1018] text-white font-bold py-2 px-1 text-[11px] uppercase tracking-wider rounded-xs flex items-center justify-center gap-1 shadow-xs transition-colors cursor-pointer"
                    >
                      <mat-icon class="text-[14px]!">add_shopping_cart</mat-icon>
                      <span>Add Rs.{{ getActivePrice(pizza) }}</span>
                    </button>
                  </div>

                </div>
              </div>

            </div>
          }
        </div>

      </div>
    </section>
  `
})
export class PizzaSection {
  cartService = inject(CartService);
  customizeRequest = output<MenuItem>();

  activePizzaTab = signal<'premier' | 'regular'>('premier');
  selectedSizes = signal<Record<string, string>>({});

  currentPizzas = computed(() => {
    const isPremier = this.activePizzaTab() === 'premier';
    return PIZZA_CHEF_MENU.filter(m => m.category === (isPremier ? 'premier-pizza' : 'regular-pizza') && !m.isSpecialPromo);
  });

  selectPizzaSize(pizzaId: string, sizeKey: string) {
    this.selectedSizes.update(curr => ({
      ...curr,
      [pizzaId]: sizeKey
    }));
  }

  getSelectedSize(pizzaId: string, pizza: MenuItem): string {
    if (this.selectedSizes()[pizzaId]) {
      return this.selectedSizes()[pizzaId];
    }
    return pizza.sizeOptions?.[0]?.key || 'medium';
  }

  getActivePrice(pizza: MenuItem): number {
    const sizeKey = this.getSelectedSize(pizza.id, pizza);
    const opt = pizza.sizeOptions?.find(o => o.key === sizeKey);
    return opt ? opt.price : (pizza.price || 0);
  }

  quickAddPizza(pizza: MenuItem) {
    const sizeKey = this.getSelectedSize(pizza.id, pizza);
    const opt = pizza.sizeOptions?.find(o => o.key === sizeKey);
    this.cartService.addItem(pizza, {
      sizeKey: opt?.key,
      sizeLabel: opt?.label,
      sizePrice: opt?.price,
      quantity: 1
    });
  }

  openCustomizer(pizza: MenuItem) {
    this.customizeRequest.emit(pizza);
  }
}
