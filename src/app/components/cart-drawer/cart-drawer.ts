import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { CartService, OrderCustomerInfo } from '../../services/cart.service';
import { BRANCH_LOCATIONS } from '../../data/menu.data';

@Component({
  selector: 'app-cart-drawer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, ReactiveFormsModule, MatIconModule],
  template: `
    @if (cartService.isDrawerOpen()) {
      <!-- Backdrop Button for accessibility -->
      <button
        type="button"
        (click)="cartService.closeDrawer()"
        class="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs transition-opacity animate-fadeIn w-full h-full border-0 cursor-default"
        aria-label="Close Cart Overlay"
      ></button>

      <!-- Drawer Content -->
      <div class="fixed inset-y-0 right-0 z-50 w-full max-w-lg bg-white shadow-2xl flex flex-col justify-between overflow-hidden animate-slideInRight border-l border-neutral-200">
        
        <!-- Header -->
        <div class="p-5 bg-[#151515] text-white flex items-center justify-between border-b border-[#7F1018]/40">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 bg-[#292929] text-[#F5B51B] border border-[#F5B51B]/40 rounded-xs flex items-center justify-center shadow-xs">
              <mat-icon class="text-[22px]!">shopping_cart</mat-icon>
            </div>
            <div>
              <h3 class="text-base font-bold font-serif uppercase tracking-wider text-[#FFF9EE]">Your Culinary Cart</h3>
              <p class="text-xs text-[#F5B51B] font-bold">
                {{ cartService.totalItemsCount() }} items • Rs. {{ cartService.subtotal() }}
              </p>
            </div>
          </div>

          <button
            type="button"
            (click)="cartService.closeDrawer()"
            class="w-8 h-8 rounded-xs border border-white/20 bg-[#292929] hover:bg-[#C91824] text-neutral-300 hover:text-white flex items-center justify-center transition-colors focus:outline-hidden cursor-pointer"
            aria-label="Close Cart Drawer"
          >
            <mat-icon class="text-[18px]!">close</mat-icon>
          </button>
        </div>

        <!-- Scrollable Middle Section -->
        <div class="flex-1 overflow-y-auto p-5 space-y-6 bg-[#FFF9EE]">
          
          <!-- Branch Selector Indicator inside Cart -->
          <div class="bg-[#F3EBDD] border border-[#F3EBDD] rounded-sm p-3.5 flex items-center justify-between gap-2 shadow-2xs">
            <div class="flex items-center gap-2.5">
              <mat-icon class="text-[#C91824] text-[20px]!">place</mat-icon>
              <div>
                <span class="text-[9px] text-neutral-500 font-bold uppercase tracking-wider block">Fulfilling Kitchen</span>
                <span class="text-xs font-bold text-[#151515] font-serif">{{ cartService.selectedBranch().name }}</span>
              </div>
            </div>

            <select
              [value]="cartService.selectedBranchId()"
              (change)="onBranchChange($event)"
              class="bg-white border border-[#F3EBDD] rounded-xs text-xs font-semibold px-3 py-1.5 text-neutral-800 cursor-pointer focus:outline-hidden focus:border-[#C91824]"
              aria-label="Select Fulfilling Branch"
            >
              @for (b of branches; track b.id) {
                <option [value]="b.id">{{ b.area }}</option>
              }
            </select>
          </div>

          <!-- Cart Items List -->
          @if (cartService.items().length === 0) {
            <div class="text-center py-16 px-4">
              <div class="w-16 h-16 bg-[#F3EBDD] border border-[#F3EBDD] rounded-full text-neutral-400 flex items-center justify-center mx-auto mb-3">
                <mat-icon class="text-[32px]!">remove_shopping_cart</mat-icon>
              </div>
              <h4 class="text-base font-bold text-[#151515] font-serif uppercase">Your cart is empty</h4>
              <p class="text-xs text-neutral-600 mt-1 max-w-xs mx-auto font-light">
                Explore our artisan pizzas, charcoal platters, and value feasts to curate your order.
              </p>
              <button
                type="button"
                (click)="cartService.closeDrawer()"
                class="mt-5 inline-flex items-center gap-1.5 bg-[#C91824] hover:bg-[#7F1018] text-white font-bold text-xs px-5 py-2.5 rounded-xs shadow-xs cursor-pointer uppercase tracking-wider transition-all"
              >
                <mat-icon class="text-[16px]!">restaurant_menu</mat-icon>
                <span>Browse Menu</span>
              </button>
            </div>
          } @else {
            <div class="space-y-3">
              <div class="flex items-center justify-between text-xs font-bold text-[#151515] uppercase tracking-wider font-serif">
                <span>Selected Delicacies</span>
                <button
                  type="button"
                  (click)="cartService.clearCart()"
                  class="text-[#C91824] hover:text-[#7F1018] font-bold uppercase text-[10px] cursor-pointer"
                >
                  clear all
                </button>
              </div>

              @for (item of cartService.items(); track item.cartId) {
                <div class="bg-white border border-[#F3EBDD] rounded-sm p-3.5 flex items-start gap-3 relative group shadow-2xs">
                  <!-- Thumbnail -->
                  <div class="w-16 h-16 rounded-xs overflow-hidden bg-neutral-900 shrink-0">
                    <img
                      [src]="item.image"
                      [alt]="item.name"
                      class="w-full h-full object-cover"
                      referrerpolicy="no-referrer"
                    />
                  </div>

                  <!-- Item details -->
                  <div class="flex-1 min-w-0">
                    <div class="flex items-start justify-between gap-1">
                      <h4 class="text-xs font-bold text-[#151515] font-serif leading-snug">
                        {{ item.name }}
                      </h4>
                      <button
                        type="button"
                        (click)="cartService.removeItem(item.cartId)"
                        class="text-neutral-400 hover:text-[#C91824] p-0.5 transition-colors cursor-pointer"
                        title="Remove Item"
                        aria-label="Remove item from cart"
                      >
                        <mat-icon class="text-[16px]!">delete</mat-icon>
                      </button>
                    </div>

                    <!-- Size / Crust / Extras Badges -->
                    <div class="flex flex-wrap gap-1 mt-1">
                      @if (item.selectedSizeLabel) {
                        <span class="bg-[#151515] text-[#F5B51B] text-[9px] font-bold uppercase px-1.5 py-0.5 rounded-2xs">
                          {{ item.selectedSizeLabel }}
                        </span>
                      }
                      @if (item.crustOption && item.crustOption !== 'Classic Hand Tossed') {
                        <span class="bg-[#C91824] text-white text-[9px] font-bold uppercase px-1.5 py-0.5 rounded-2xs">
                          {{ item.crustOption }}
                        </span>
                      }
                      @for (extra of item.addonsList; track extra) {
                        <span class="bg-[#F3EBDD] text-neutral-800 text-[9px] font-medium px-1.5 py-0.5 border border-[#F3EBDD] rounded-2xs">
                          + {{ extra }}
                        </span>
                      }
                    </div>

                    <!-- Price & Quantity -->
                    <div class="flex items-center justify-between mt-2.5 pt-1.5 border-t border-[#F3EBDD]">
                      <span class="text-xs font-bold text-[#C91824] font-serif">
                        Rs. {{ item.unitPrice * item.quantity }}
                        <span class="text-[10px] text-neutral-500 font-normal">({{ item.unitPrice }} each)</span>
                      </span>

                      <!-- Controls -->
                      <div class="flex items-center gap-1 bg-[#FFF9EE] border border-[#F3EBDD] rounded-xs p-0.5">
                        <button
                          type="button"
                          (click)="cartService.updateQuantity(item.cartId, -1)"
                          class="w-5 h-5 bg-white rounded-2xs flex items-center justify-center text-xs font-bold text-neutral-800 hover:bg-[#C91824] hover:text-white cursor-pointer transition-colors border border-[#F3EBDD]"
                          aria-label="Decrease quantity"
                        >
                          -
                        </button>
                        <span class="text-xs font-bold w-4 text-center text-[#151515]">{{ item.quantity }}</span>
                        <button
                          type="button"
                          (click)="cartService.updateQuantity(item.cartId, 1)"
                          class="w-5 h-5 bg-white rounded-2xs flex items-center justify-center text-xs font-bold text-neutral-800 hover:bg-[#C91824] hover:text-white cursor-pointer transition-colors border border-[#F3EBDD]"
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>
                    </div>

                  </div>
                </div>
              }
            </div>

            <!-- Checkout Details Form -->
            <form [formGroup]="checkoutForm" class="pt-5 border-t border-[#F3EBDD] space-y-4">
              
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-[#151515] font-serif uppercase tracking-wider">
                  Guest & Delivery Details
                </span>
                <span class="text-[10px] bg-[#F3EBDD] border border-[#F3EBDD] px-2.5 py-0.5 text-neutral-800 font-bold uppercase rounded-xs">Cash On Delivery</span>
              </div>

              <!-- Order Type Toggle -->
              <div class="grid grid-cols-3 gap-1 bg-[#F3EBDD] p-1 border border-[#F3EBDD] rounded-xs">
                <button
                  type="button"
                  (click)="setOrderType('delivery')"
                  [class]="checkoutForm.get('orderType')?.value === 'delivery' ? 'bg-[#C91824] text-white font-bold shadow-xs' : 'text-neutral-700 font-medium hover:text-[#C91824]'"
                  class="py-1.5 text-xs flex items-center justify-center gap-1 rounded-2xs cursor-pointer uppercase tracking-wider transition-all"
                >
                  <mat-icon class="text-[14px]!">two_wheeler</mat-icon>
                  <span>Delivery</span>
                </button>

                <button
                  type="button"
                  (click)="setOrderType('pickup')"
                  [class]="checkoutForm.get('orderType')?.value === 'pickup' ? 'bg-[#C91824] text-white font-bold shadow-xs' : 'text-neutral-700 font-medium hover:text-[#C91824]'"
                  class="py-1.5 text-xs flex items-center justify-center gap-1 rounded-2xs cursor-pointer uppercase tracking-wider transition-all"
                >
                  <mat-icon class="text-[14px]!">storefront</mat-icon>
                  <span>Takeaway</span>
                </button>

                <button
                  type="button"
                  (click)="setOrderType('dinein')"
                  [class]="checkoutForm.get('orderType')?.value === 'dinein' ? 'bg-[#C91824] text-white font-bold shadow-xs' : 'text-neutral-700 font-medium hover:text-[#C91824]'"
                  class="py-1.5 text-xs flex items-center justify-center gap-1 rounded-2xs cursor-pointer uppercase tracking-wider transition-all"
                >
                  <mat-icon class="text-[14px]!">table_restaurant</mat-icon>
                  <span>Dine-In</span>
                </button>
              </div>

              <!-- Customer Name & Phone -->
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label for="checkout-name" class="block text-[10px] font-bold uppercase tracking-wider text-neutral-700 mb-1">Your Full Name *</label>
                  <input
                    id="checkout-name"
                    type="text"
                    formControlName="name"
                    placeholder="e.g. Muhammad Ali"
                    class="w-full px-3 py-2 bg-white border border-[#F3EBDD] rounded-xs text-xs font-medium focus:outline-hidden focus:border-[#C91824]"
                  />
                </div>

                <div>
                  <label for="checkout-phone" class="block text-[10px] font-bold uppercase tracking-wider text-neutral-700 mb-1">Mobile Phone *</label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    formControlName="phone"
                    placeholder="0300 1234567"
                    class="w-full px-3 py-2 bg-white border border-[#F3EBDD] rounded-xs text-xs font-medium focus:outline-hidden focus:border-[#C91824]"
                  />
                </div>
              </div>

              <!-- Address if delivery -->
              @if (checkoutForm.get('orderType')?.value === 'delivery') {
                <div class="space-y-2">
                  <div>
                    <label for="checkout-address" class="block text-[10px] font-bold uppercase tracking-wider text-neutral-700 mb-1">Delivery Address *</label>
                    <input
                      id="checkout-address"
                      type="text"
                      formControlName="address"
                      placeholder="House/Shop #, Street, Area / Mohallah"
                      class="w-full px-3 py-2 bg-white border border-[#F3EBDD] rounded-xs text-xs font-medium focus:outline-hidden focus:border-[#C91824]"
                    />
                  </div>

                  <div>
                    <label for="checkout-landmark" class="block text-[10px] font-bold uppercase tracking-wider text-neutral-700 mb-1">Nearest Landmark (Optional)</label>
                    <input
                      id="checkout-landmark"
                      type="text"
                      formControlName="nearestLandmark"
                      placeholder="e.g. Near Shell pump, opposite main mosque"
                      class="w-full px-3 py-2 bg-white border border-[#F3EBDD] rounded-xs text-xs font-medium focus:outline-hidden focus:border-[#C91824]"
                    />
                  </div>
                </div>
              }

              <!-- Payment Method -->
              <div>
                <label for="checkout-payment" class="block text-[10px] font-bold uppercase tracking-wider text-neutral-700 mb-1">Payment Method</label>
                <select
                  id="checkout-payment"
                  formControlName="paymentMethod"
                  class="w-full px-3 py-2 bg-white border border-[#F3EBDD] rounded-xs text-xs font-medium focus:outline-hidden focus:border-[#C91824] cursor-pointer"
                >
                  <option value="cod">Cash on Delivery / Pickup (COD)</option>
                  <option value="easypaisa">EasyPaisa on Delivery</option>
                  <option value="jazzcash">JazzCash on Delivery</option>
                  <option value="card_on_delivery">Debit/Credit Card Machine</option>
                </select>
              </div>

              <!-- Special Instructions -->
              <div>
                <label for="checkout-notes" class="block text-[10px] font-bold uppercase tracking-wider text-neutral-700 mb-1">Kitchen Notes / Instructions</label>
                <input
                  id="checkout-notes"
                  type="text"
                  formControlName="notes"
                  placeholder="e.g. Make it extra spicy, bring extra napkins"
                  class="w-full px-3 py-2 bg-white border border-[#F3EBDD] rounded-xs text-xs font-medium focus:outline-hidden focus:border-[#C91824]"
                />
              </div>

            </form>
          }

        </div>

        <!-- Footer Checkout Summary -->
        @if (cartService.items().length > 0) {
          <div class="p-5 bg-[#F3EBDD] border-t border-[#F3EBDD] space-y-3.5">
            
            <!-- Summary breakdown -->
            <div class="space-y-1.5 text-xs">
              <div class="flex items-center justify-between text-neutral-600 font-medium">
                <span>Subtotal</span>
                <span class="font-bold text-[#151515]">Rs. {{ cartService.subtotal() }}</span>
              </div>

              <div class="flex items-center justify-between text-neutral-600 font-medium">
                <span>Delivery Fee</span>
                @if (checkoutForm.get('orderType')?.value !== 'delivery') {
                  <span class="text-emerald-700 font-bold">N/A (Pickup/Dine-in)</span>
                } @else if (cartService.deliveryFee() === 0) {
                  <span class="text-emerald-700 font-bold">FREE (Orders > Rs.2500)</span>
                } @else {
                  <span class="font-bold text-[#151515]">Rs. {{ cartService.deliveryFee() }}</span>
                }
              </div>

              <div class="flex items-center justify-between text-sm font-bold text-[#151515] pt-2 border-t border-neutral-300 font-serif">
                <span class="uppercase">Grand Total</span>
                <span class="text-xl text-[#C91824] font-serif font-bold">
                  Rs. {{ getCalculatedGrandTotal() }}
                </span>
              </div>
            </div>

            <!-- Submit Buttons -->
            <div class="space-y-2 pt-1">
              <button
                type="button"
                [disabled]="!checkoutForm.valid"
                (click)="submitOrder()"
                class="w-full bg-[#C91824] hover:bg-[#7F1018] disabled:opacity-50 text-white font-bold py-3 text-xs uppercase tracking-wider rounded-xs shadow-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <mat-icon class="text-[18px]!">electric_bolt</mat-icon>
                <span>Confirm Order (Rs. {{ getCalculatedGrandTotal() }})</span>
              </button>

              <button
                type="button"
                [disabled]="!checkoutForm.valid"
                (click)="submitOrderWhatsApp()"
                class="w-full bg-emerald-700 hover:bg-emerald-600 disabled:opacity-50 text-white font-bold py-2.5 text-xs uppercase tracking-wider rounded-xs shadow-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <mat-icon class="text-[18px]!">chat</mat-icon>
                <span>Direct WhatsApp Instant Order</span>
              </button>
            </div>

          </div>
        }

      </div>
    }
  `
})
export class CartDrawer {
  cartService = inject(CartService);
  fb = inject(FormBuilder);
  branches = BRANCH_LOCATIONS;

  checkoutForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    phone: ['', [Validators.required, Validators.minLength(9)]],
    address: ['', [Validators.required]],
    nearestLandmark: [''],
    orderType: ['delivery', [Validators.required]],
    paymentMethod: ['cod', [Validators.required]],
    notes: ['']
  });

  onBranchChange(event: Event) {
    const val = (event.target as HTMLSelectElement).value;
    this.cartService.setBranch(val);
  }

  setOrderType(type: 'delivery' | 'pickup' | 'dinein') {
    this.checkoutForm.patchValue({ orderType: type });
    if (type !== 'delivery') {
      this.checkoutForm.get('address')?.clearValidators();
    } else {
      this.checkoutForm.get('address')?.setValidators([Validators.required]);
    }
    this.checkoutForm.get('address')?.updateValueAndValidity();
  }

  getCalculatedGrandTotal(): number {
    const isDelivery = this.checkoutForm.get('orderType')?.value === 'delivery';
    const sub = this.cartService.subtotal();
    const fee = isDelivery ? this.cartService.deliveryFee() : 0;
    return sub + fee;
  }

  submitOrder() {
    if (this.checkoutForm.invalid) return;

    const raw = this.checkoutForm.value;
    const customer: OrderCustomerInfo = {
      name: raw.name || '',
      phone: raw.phone || '',
      address: raw.address || (raw.orderType !== 'delivery' ? 'Takeaway / In-Store' : ''),
      nearestLandmark: raw.nearestLandmark || '',
      orderType: (raw.orderType as 'delivery' | 'pickup' | 'dinein') || 'delivery',
      paymentMethod: (raw.paymentMethod as 'cod' | 'easypaisa' | 'jazzcash' | 'card_on_delivery') || 'cod',
      notes: raw.notes || ''
    };

    this.cartService.placeOrder(customer);
  }

  submitOrderWhatsApp() {
    if (this.checkoutForm.invalid) return;

    const raw = this.checkoutForm.value;
    const customer: OrderCustomerInfo = {
      name: raw.name || '',
      phone: raw.phone || '',
      address: raw.address || (raw.orderType !== 'delivery' ? 'Takeaway / In-Store' : ''),
      nearestLandmark: raw.nearestLandmark || '',
      orderType: (raw.orderType as 'delivery' | 'pickup' | 'dinein') || 'delivery',
      paymentMethod: (raw.paymentMethod as 'cod' | 'easypaisa' | 'jazzcash' | 'card_on_delivery') || 'cod',
      notes: raw.notes || ''
    };

    const order = this.cartService.placeOrder(customer);
    this.cartService.openWhatsAppForOrder(order);
  }
}
