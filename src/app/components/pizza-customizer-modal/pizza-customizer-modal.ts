import { ChangeDetectionStrategy, Component, inject, signal, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { CartService } from '../../services/cart.service';
import { MenuItem } from '../../data/menu.data';

@Component({
  selector: 'app-pizza-customizer-modal',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, MatIconModule],
  template: `
    @if (isOpen()) {
      <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xs overflow-y-auto animate-fadeIn">
        <div class="relative w-full max-w-2xl bg-white rounded-sm shadow-2xl overflow-hidden my-8 border border-neutral-200">
          
          <!-- Header with image banner -->
          <div class="relative bg-[#151515] text-white p-6 pb-8 overflow-hidden border-b border-[#7F1018]/40">
            <div class="absolute inset-0 opacity-30">
              <img
                [src]="pizza()?.image"
                [alt]="pizza()?.name"
                class="w-full h-full object-cover"
                referrerpolicy="no-referrer"
              />
            </div>
            <div class="absolute inset-0 bg-gradient-to-t from-[#151515] via-[#151515]/80 to-transparent"></div>

            <div class="relative z-10 flex items-start justify-between gap-4">
              <div>
                <span class="font-cursive text-2xl text-[#F5B51B] block">
                  Artisan Pizza Customizer
                </span>
                <h3 class="text-2xl sm:text-3xl font-bold text-[#FFF9EE] font-serif uppercase tracking-wide">
                  {{ pizza()?.name }}
                </h3>
                @if (pizza()?.urduName) {
                  <p class="text-[#D9B45B] font-urdu text-sm font-bold mt-0.5">{{ pizza()?.urduName }}</p>
                }
                <p class="text-neutral-300 text-xs mt-1 max-w-md font-light">{{ pizza()?.ingredients || pizza()?.description }}</p>
              </div>

              <button
                type="button"
                (click)="closeModal()"
                class="w-8 h-8 rounded-xs border border-white/20 bg-[#292929] hover:bg-[#C91824] text-neutral-300 hover:text-white flex items-center justify-center transition-colors focus:outline-hidden cursor-pointer"
                aria-label="Close Customizer"
              >
                <mat-icon class="text-[18px]!">close</mat-icon>
              </button>
            </div>
          </div>

          <!-- Body Customization Options -->
          <div class="p-6 space-y-6 max-h-[60vh] overflow-y-auto bg-[#FFF9EE]">
            
            <!-- STEP 1: SIZE SELECTION -->
            <div class="bg-white p-4 border border-[#F3EBDD] rounded-sm shadow-2xs">
              <div class="flex items-center justify-between mb-3">
                <div class="text-xs font-bold text-[#151515] font-serif uppercase tracking-wider flex items-center gap-1.5">
                  <span class="w-5 h-5 bg-[#C91824] text-white text-[10px] rounded-full flex items-center justify-center font-bold">1</span>
                  Select Pizza Size (Required)
                </div>
                <span class="text-[10px] font-bold text-[#C91824] uppercase">* Mandatory</span>
              </div>

              <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                @for (opt of pizza()?.sizeOptions; track opt.key) {
                  <button
                    type="button"
                    (click)="selectedSizeKey.set(opt.key)"
                    [class]="selectedSizeKey() === opt.key ? 'border-[#F5B51B] bg-[#151515] text-[#F5B51B] font-bold shadow-xs' : 'border-[#F3EBDD] bg-[#FFF9EE] text-neutral-700 hover:border-[#C91824] font-medium'"
                    class="p-2.5 border rounded-xs text-center transition-all flex flex-col items-center justify-center cursor-pointer uppercase"
                  >
                    <span class="text-xs">{{ opt.label }}</span>
                    <span class="text-xs font-bold mt-1 font-serif">Rs. {{ opt.price }}</span>
                  </button>
                }
              </div>
            </div>

            <!-- STEP 2: CRUST SELECTION & UPGRADES -->
            <div class="bg-white p-4 border border-[#F3EBDD] rounded-sm shadow-2xs">
              <div class="flex items-center justify-between mb-3">
                <div class="text-xs font-bold text-[#151515] font-serif uppercase tracking-wider flex items-center gap-1.5">
                  <span class="w-5 h-5 bg-[#C91824] text-white text-[10px] rounded-full flex items-center justify-center font-bold">2</span>
                  Select Crust Style
                </div>
                <span class="text-[10px] text-neutral-500 font-medium uppercase">Stuffed or Classic</span>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <!-- Standard Regular -->
                <button
                  type="button"
                  (click)="selectedCrust.set('standard')"
                  [class]="selectedCrust() === 'standard' ? 'border-[#F5B51B] bg-[#151515] text-[#FFF9EE] font-bold shadow-xs' : 'border-[#F3EBDD] bg-[#FFF9EE] text-neutral-700 hover:border-[#C91824]'"
                  class="p-3 border rounded-xs text-left transition-all flex items-center justify-between cursor-pointer"
                >
                  <div>
                    <span class="text-xs font-bold uppercase block font-serif" [class.text-[#FFF9EE]]="selectedCrust() === 'standard'" [class.text-[#151515]]="selectedCrust() !== 'standard'">Classic Hand Tossed</span>
                    <span class="text-[10px] text-neutral-400 font-light">Fresh baked traditional crust</span>
                  </div>
                  <span class="text-[10px] font-bold uppercase text-emerald-700">Included</span>
                </button>

                <!-- Thin Crust -->
                <button
                  type="button"
                  (click)="selectedCrust.set('thin')"
                  [class]="selectedCrust() === 'thin' ? 'border-[#F5B51B] bg-[#151515] text-[#FFF9EE] font-bold shadow-xs' : 'border-[#F3EBDD] bg-[#FFF9EE] text-neutral-700 hover:border-[#C91824]'"
                  class="p-3 border rounded-xs text-left transition-all flex items-center justify-between cursor-pointer"
                >
                  <div>
                    <span class="text-xs font-bold uppercase block font-serif" [class.text-[#FFF9EE]]="selectedCrust() === 'thin'" [class.text-[#151515]]="selectedCrust() !== 'thin'">Thin & Crispy Crust</span>
                    <span class="text-[10px] text-neutral-400 font-light">Light, golden crunchy base</span>
                  </div>
                  <span class="text-[10px] font-bold uppercase text-[#C91824] font-serif" [class.text-[#F5B51B]]="selectedCrust() === 'thin'">+ Rs. 100</span>
                </button>

                <!-- Kabab Stuffed Crust -->
                <button
                  type="button"
                  (click)="selectedCrust.set('stuffed-kabab')"
                  [class]="selectedCrust() === 'stuffed-kabab' ? 'border-[#F5B51B] bg-[#151515] text-[#FFF9EE] font-bold shadow-xs' : 'border-[#F3EBDD] bg-[#FFF9EE] text-neutral-700 hover:border-[#C91824]'"
                  class="p-3 border rounded-xs text-left transition-all flex items-center justify-between cursor-pointer"
                >
                  <div>
                    <span class="text-xs font-bold uppercase block font-serif" [class.text-[#FFF9EE]]="selectedCrust() === 'stuffed-kabab'" [class.text-[#151515]]="selectedCrust() !== 'stuffed-kabab'">Stuffed Kabab Crust</span>
                    <span class="text-[10px] text-neutral-400 font-light">Juicy seekh kabab ring edge</span>
                  </div>
                  <span class="text-[10px] font-bold uppercase text-[#C91824] font-serif" [class.text-[#F5B51B]]="selectedCrust() === 'stuffed-kabab'">+ Rs. {{ getStuffedPrice() }}</span>
                </button>

                <!-- Cheese Stuffed Crust -->
                <button
                  type="button"
                  (click)="selectedCrust.set('stuffed-cheese')"
                  [class]="selectedCrust() === 'stuffed-cheese' ? 'border-[#F5B51B] bg-[#151515] text-[#FFF9EE] font-bold shadow-xs' : 'border-[#F3EBDD] bg-[#FFF9EE] text-neutral-700 hover:border-[#C91824]'"
                  class="p-3 border rounded-xs text-left transition-all flex items-center justify-between cursor-pointer"
                >
                  <div>
                    <span class="text-xs font-bold uppercase block font-serif" [class.text-[#FFF9EE]]="selectedCrust() === 'stuffed-cheese'" [class.text-[#151515]]="selectedCrust() !== 'stuffed-cheese'">Stuffed Cheese Crust</span>
                    <span class="text-[10px] text-neutral-400 font-light">Molten mozzarella pocket</span>
                  </div>
                  <span class="text-[10px] font-bold uppercase text-[#C91824] font-serif" [class.text-[#F5B51B]]="selectedCrust() === 'stuffed-cheese'">+ Rs. {{ getStuffedPrice() }}</span>
                </button>
              </div>
            </div>

            <!-- STEP 3: EXTRAS & SAUCES -->
            <div class="bg-white p-4 border border-[#F3EBDD] rounded-sm shadow-2xs">
              <div class="flex items-center justify-between mb-3">
                <div class="text-xs font-bold text-[#151515] font-serif uppercase tracking-wider flex items-center gap-1.5">
                  <span class="w-5 h-5 bg-[#C91824] text-white text-[10px] rounded-full flex items-center justify-center font-bold">3</span>
                  Extra Toppings & Sauces
                </div>
                <span class="text-[10px] text-neutral-500 font-medium uppercase">Optional</span>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <!-- Extra Topping -->
                <label class="flex items-center justify-between p-2.5 border border-[#F3EBDD] rounded-xs bg-[#FFF9EE] hover:border-[#C91824] cursor-pointer transition-colors">
                  <div class="flex items-center gap-2">
                    <input
                      type="checkbox"
                      [checked]="extraToppings()"
                      (change)="extraToppings.set(!extraToppings())"
                      class="w-4 h-4 accent-[#C91824] cursor-pointer"
                    />
                    <span class="text-xs font-medium text-neutral-800">Extra Meat & Veg</span>
                  </div>
                  <span class="text-[10px] font-bold uppercase text-[#C91824] font-serif">+ Rs. {{ getExtraToppingPrice() }}</span>
                </label>

                <!-- Dip Sauce -->
                <label class="flex items-center justify-between p-2.5 border border-[#F3EBDD] rounded-xs bg-[#FFF9EE] hover:border-[#C91824] cursor-pointer transition-colors">
                  <div class="flex items-center gap-2">
                    <input
                      type="checkbox"
                      [checked]="extraDipSauce()"
                      (change)="extraDipSauce.set(!extraDipSauce())"
                      class="w-4 h-4 accent-[#C91824] cursor-pointer"
                    />
                    <span class="text-xs font-medium text-neutral-800">Dip Sauce Cup</span>
                  </div>
                  <span class="text-[10px] font-bold uppercase text-[#C91824] font-serif">+ Rs. 100</span>
                </label>

                <!-- Special Sauce -->
                <label class="flex items-center justify-between p-2.5 border border-[#F3EBDD] rounded-xs bg-[#FFF9EE] hover:border-[#C91824] cursor-pointer transition-colors">
                  <div class="flex items-center gap-2">
                    <input
                      type="checkbox"
                      [checked]="extraSpecialSauce()"
                      (change)="extraSpecialSauce.set(!extraSpecialSauce())"
                      class="w-4 h-4 accent-[#C91824] cursor-pointer"
                    />
                    <span class="text-xs font-medium text-neutral-800">Special Chef Sauce</span>
                  </div>
                  <span class="text-[10px] font-bold uppercase text-[#C91824] font-serif">+ Rs. 100</span>
                </label>

                <!-- Peri Peri Sauce -->
                <label class="flex items-center justify-between p-2.5 border border-[#F3EBDD] rounded-xs bg-[#FFF9EE] hover:border-[#C91824] cursor-pointer transition-colors">
                  <div class="flex items-center gap-2">
                    <input
                      type="checkbox"
                      [checked]="extraPeriSauce()"
                      (change)="extraPeriSauce.set(!extraPeriSauce())"
                      class="w-4 h-4 accent-[#C91824] cursor-pointer"
                    />
                    <span class="text-xs font-medium text-neutral-800">Peri Peri Sauce</span>
                  </div>
                  <span class="text-[10px] font-bold uppercase text-[#C91824] font-serif">+ Rs. 100</span>
                </label>
              </div>
            </div>

            <!-- STEP 4: QUANTITY -->
            <div class="bg-white p-4 border border-[#F3EBDD] rounded-sm shadow-2xs">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-[#151515] font-serif uppercase tracking-wider">Quantity</span>
                <div class="flex items-center gap-2 bg-[#FFF9EE] border border-[#F3EBDD] rounded-xs p-1">
                  <button
                    type="button"
                    (click)="decrementQty()"
                    class="w-7 h-7 bg-white rounded-2xs border border-[#F3EBDD] text-neutral-800 font-bold flex items-center justify-center hover:bg-[#C91824] hover:text-white cursor-pointer transition-colors"
                  >
                    -
                  </button>
                  <span class="font-bold text-sm text-[#151515] w-6 text-center">{{ quantity() }}</span>
                  <button
                    type="button"
                    (click)="incrementQty()"
                    class="w-7 h-7 bg-white rounded-2xs border border-[#F3EBDD] text-neutral-800 font-bold flex items-center justify-center hover:bg-[#C91824] hover:text-white cursor-pointer transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

          </div>

          <!-- Footer Actions & Total Calculation -->
          <div class="p-6 bg-[#F3EBDD] border-t border-[#F3EBDD] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div class="text-center sm:text-left">
              <span class="text-[10px] text-neutral-500 font-bold uppercase tracking-wider block">Calculated Total</span>
              <span class="text-2xl sm:text-3xl font-bold text-[#C91824] font-serif">
                Rs. {{ calculateTotalPrice() }}
              </span>
            </div>

            <div class="flex items-center gap-3 w-full sm:w-auto">
              <button
                type="button"
                (click)="closeModal()"
                class="w-1/2 sm:w-auto px-5 py-2.5 border border-neutral-300 rounded-xs bg-white text-neutral-700 font-bold text-xs uppercase tracking-wider hover:bg-neutral-100 transition-colors cursor-pointer"
              >
                Cancel
              </button>

              <button
                type="button"
                (click)="addToCart()"
                class="w-1/2 sm:w-auto flex-1 inline-flex items-center justify-center gap-2 bg-[#C91824] hover:bg-[#7F1018] text-white font-bold text-xs uppercase tracking-wider px-6 py-2.5 rounded-xs shadow-xs transition-all cursor-pointer"
              >
                <mat-icon class="text-[18px]!">shopping_cart</mat-icon>
                <span>Add To Cart</span>
              </button>
            </div>
          </div>

        </div>
      </div>
    }
  `
})
export class PizzaCustomizerModal {
  cartService = inject(CartService);

  isOpen = input<boolean>(false);
  pizza = input<MenuItem | null>(null);
  closed = output<void>();

  selectedSizeKey = signal<string>('medium');
  selectedCrust = signal<'standard' | 'thin' | 'stuffed-kabab' | 'stuffed-cheese'>('standard');
  extraToppings = signal<boolean>(false);
  extraDipSauce = signal<boolean>(false);
  extraSpecialSauce = signal<boolean>(false);
  extraPeriSauce = signal<boolean>(false);
  quantity = signal<number>(1);

  getStuffedPrice(): number {
    const sz = this.selectedSizeKey();
    if (sz === 'small') return 250;
    if (sz === 'medium') return 350;
    if (sz === 'large') return 450;
    if (sz === 'family') return 550;
    return 350;
  }

  getExtraToppingPrice(): number {
    const sz = this.selectedSizeKey();
    return sz === 'small' ? 100 : 150;
  }

  incrementQty() {
    this.quantity.update(q => q + 1);
  }

  decrementQty() {
    this.quantity.update(q => (q > 1 ? q - 1 : 1));
  }

  calculateTotalPrice(): number {
    const currentPizza = this.pizza();
    if (!currentPizza) return 0;

    let base = 0;
    const opt = currentPizza.sizeOptions?.find(o => o.key === this.selectedSizeKey());
    if (opt) {
      base = opt.price;
    } else if (currentPizza.sizeOptions && currentPizza.sizeOptions.length > 0) {
      base = currentPizza.sizeOptions[0].price;
    } else {
      base = currentPizza.price || 0;
    }

    let crustAddon = 0;
    if (this.selectedCrust() === 'thin') crustAddon = 100;
    if (this.selectedCrust() === 'stuffed-kabab' || this.selectedCrust() === 'stuffed-cheese') {
      crustAddon = this.getStuffedPrice();
    }

    const toppingsAddon = this.extraToppings() ? this.getExtraToppingPrice() : 0;
    const sauceAddon = (this.extraDipSauce() ? 100 : 0) + (this.extraSpecialSauce() ? 100 : 0) + (this.extraPeriSauce() ? 100 : 0);

    return (base + crustAddon + toppingsAddon + sauceAddon) * this.quantity();
  }

  addToCart() {
    const currentPizza = this.pizza();
    if (!currentPizza) return;

    const opt = currentPizza.sizeOptions?.find(o => o.key === this.selectedSizeKey()) || currentPizza.sizeOptions?.[0];
    const crustLabel =
      this.selectedCrust() === 'thin' ? 'Thin Crust (+Rs 100)' :
      this.selectedCrust() === 'stuffed-kabab' ? `Stuffed Kabab Crust (+Rs ${this.getStuffedPrice()})` :
      this.selectedCrust() === 'stuffed-cheese' ? `Stuffed Cheese Crust (+Rs ${this.getStuffedPrice()})` :
      'Classic Hand Tossed';

    const crustPrice =
      this.selectedCrust() === 'thin' ? 100 :
      (this.selectedCrust() === 'stuffed-kabab' || this.selectedCrust() === 'stuffed-cheese') ? this.getStuffedPrice() : 0;

    const addons: string[] = [];
    if (this.extraToppings()) addons.push(`Extra Topping (+Rs ${this.getExtraToppingPrice()})`);
    if (this.extraDipSauce()) addons.push('Dip Sauce (+Rs 100)');
    if (this.extraSpecialSauce()) addons.push('Special Sauce (+Rs 100)');
    if (this.extraPeriSauce()) addons.push('Peri Peri Sauce (+Rs 100)');

    const extraToppingsPrice = (this.extraToppings() ? this.getExtraToppingPrice() : 0) +
      (this.extraDipSauce() ? 100 : 0) + (this.extraSpecialSauce() ? 100 : 0) + (this.extraPeriSauce() ? 100 : 0);

    this.cartService.addItem(currentPizza, {
      sizeKey: opt?.key,
      sizeLabel: opt?.label,
      sizePrice: opt?.price,
      crustOption: crustLabel,
      crustPrice,
      extraToppingsPrice,
      addonsList: addons,
      quantity: this.quantity()
    });

    this.closeModal();
  }

  closeModal() {
    this.closed.emit();
  }
}
