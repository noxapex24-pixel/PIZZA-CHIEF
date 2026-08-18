import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-order-receipt-modal',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, MatIconModule],
  template: `
    @if (cartService.isReceiptModalOpen() && cartService.lastPlacedOrder(); as order) {
      <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xs overflow-y-auto animate-fadeIn">
        <div class="relative w-full max-w-lg bg-white rounded-sm shadow-2xl overflow-hidden my-8 border border-neutral-200">
          
          <!-- Top Confirmation Banner -->
          <div class="bg-[#0c0b0b] p-6 text-white text-center relative border-b border-white/10">
            <div class="w-12 h-12 bg-[#181716] text-[#c59d5f] border border-[#c59d5f]/50 rounded-full flex items-center justify-center mx-auto mb-3 shadow-xs">
              <mat-icon class="text-[28px]!">check_circle</mat-icon>
            </div>
            
            <span class="font-cursive text-2xl text-[#c59d5f] block">Order Confirmed</span>
            <h3 class="text-2xl font-bold font-serif uppercase tracking-wide">
              Thank You, {{ order.customer.name }}!
            </h3>
            <p class="text-xs text-[#c59d5f] font-urdu mt-0.5">آپ کا آرڈر موصول ہو چکا ہے</p>
            <p class="text-xs text-neutral-400 mt-1 font-light">
              Order Reference: <span class="font-mono font-bold text-[#c59d5f] text-sm">#{{ order.orderId }}</span>
            </p>
          </div>

          <!-- Body details -->
          <div class="p-6 space-y-5 max-h-[60vh] overflow-y-auto bg-[#fbf9f6]">
            
            <!-- Live Step Status Tracker -->
            <div class="bg-white p-4 border border-neutral-200/90 rounded-sm shadow-2xs">
              <div class="flex items-center justify-between text-xs font-semibold text-neutral-700 mb-3">
                <span>Estimated Time: {{ order.estimatedMinutes }} mins</span>
                <span class="text-[#c59d5f] uppercase font-bold">Status: In Kitchen</span>
              </div>

              <!-- Stepper -->
              <div class="grid grid-cols-4 gap-1 text-center">
                <div class="flex flex-col items-center">
                  <div class="w-7 h-7 bg-emerald-700 text-white rounded-full flex items-center justify-center text-xs font-bold shadow-xs">
                    <mat-icon class="text-[14px]!">check</mat-icon>
                  </div>
                  <span class="text-[9px] font-bold text-neutral-900 uppercase mt-1">Received</span>
                </div>

                <div class="flex flex-col items-center">
                  <div class="w-7 h-7 bg-[#c59d5f] text-white rounded-full flex items-center justify-center text-xs font-bold animate-pulse shadow-xs">
                    <mat-icon class="text-[14px]!">skillet</mat-icon>
                  </div>
                  <span class="text-[9px] font-bold text-[#c59d5f] uppercase mt-1">Kitchen</span>
                </div>

                <div class="flex flex-col items-center opacity-40">
                  <div class="w-7 h-7 bg-neutral-200 text-neutral-600 rounded-full flex items-center justify-center text-xs font-bold">
                    <mat-icon class="text-[14px]!">local_pizza</mat-icon>
                  </div>
                  <span class="text-[9px] font-medium text-neutral-500 uppercase mt-1">Baking</span>
                </div>

                <div class="flex flex-col items-center opacity-40">
                  <div class="w-7 h-7 bg-neutral-200 text-neutral-600 rounded-full flex items-center justify-center text-xs font-bold">
                    <mat-icon class="text-[14px]!">two_wheeler</mat-icon>
                  </div>
                  <span class="text-[9px] font-medium text-neutral-500 uppercase mt-1">Delivery</span>
                </div>
              </div>
            </div>

            <!-- Branch & Delivery Details -->
            <div class="bg-white p-4 border border-neutral-200/90 rounded-sm text-xs space-y-2 shadow-2xs">
              <div class="flex items-center justify-between">
                <span class="text-neutral-400 font-bold uppercase text-[10px]">Branch:</span>
                <span class="font-bold text-neutral-900 uppercase font-serif">{{ order.branch.name }}</span>
              </div>
              <div class="flex items-center justify-between">
                <span class="text-neutral-400 font-bold uppercase text-[10px]">Order Type:</span>
                <span class="font-bold text-[#c59d5f] uppercase">{{ order.customer.orderType }}</span>
              </div>
              <div class="flex items-center justify-between">
                <span class="text-neutral-400 font-bold uppercase text-[10px]">Customer Phone:</span>
                <span class="font-semibold text-neutral-800">{{ order.customer.phone }}</span>
              </div>
              @if (order.customer.orderType === 'delivery') {
                <div class="pt-2 border-t border-neutral-200">
                  <span class="text-neutral-400 font-bold uppercase text-[10px] block mb-0.5">Delivery Address:</span>
                  <p class="font-medium text-neutral-800">{{ order.customer.address }}</p>
                  @if (order.customer.nearestLandmark) {
                    <p class="text-neutral-500 mt-0.5">Landmark: {{ order.customer.nearestLandmark }}</p>
                  }
                </div>
              }
            </div>

            <!-- Itemized list -->
            <div class="space-y-2">
              <span class="text-xs font-bold uppercase text-neutral-900 font-serif block">Ordered Delicacies</span>
              
              <div class="divide-y divide-neutral-200 border border-neutral-200 rounded-sm bg-white overflow-hidden shadow-2xs">
                @for (item of order.items; track item.cartId) {
                  <div class="p-3 flex items-center justify-between text-xs">
                    <div>
                      <span class="font-semibold text-neutral-900 font-serif">{{ item.name }}</span>
                      <span class="text-neutral-400 font-medium ml-1">x {{ item.quantity }}</span>
                      
                      @if (item.selectedSizeLabel) {
                        <span class="text-[9px] text-[#c59d5f] font-bold uppercase block">Size: {{ item.selectedSizeLabel }}</span>
                      }
                      @if (item.crustOption) {
                        <span class="text-[9px] text-neutral-600 font-medium uppercase block">Crust: {{ item.crustOption }}</span>
                      }
                    </div>

                    <span class="font-bold text-neutral-900 font-serif">
                      Rs. {{ item.unitPrice * item.quantity }}
                    </span>
                  </div>
                }
              </div>
            </div>

            <!-- Total Breakdown -->
            <div class="bg-white border border-neutral-200/90 rounded-sm p-4 space-y-1.5 text-xs shadow-2xs">
              <div class="flex items-center justify-between text-neutral-500 font-medium">
                <span>Subtotal</span>
                <span class="font-bold text-neutral-900">Rs. {{ order.subtotal }}</span>
              </div>
              <div class="flex items-center justify-between text-neutral-500 font-medium">
                <span>Delivery Fee</span>
                <span class="font-bold text-neutral-900">{{ order.deliveryFee === 0 ? 'FREE' : 'Rs. ' + order.deliveryFee }}</span>
              </div>
              <div class="flex items-center justify-between text-base font-bold text-neutral-900 pt-2 border-t border-neutral-200 font-serif">
                <span class="uppercase">Total Due</span>
                <span class="text-xl text-[#c59d5f] font-serif font-bold">Rs. {{ order.total }}</span>
              </div>
            </div>

          </div>

          <!-- Footer Actions -->
          <div class="p-6 bg-white border-t border-neutral-200 flex flex-col sm:flex-row items-center gap-3">
            <button
              type="button"
              (click)="cartService.openWhatsAppForOrder(order)"
              class="w-full sm:flex-1 bg-emerald-700 hover:bg-emerald-600 text-white font-bold py-2.5 text-xs uppercase tracking-wider rounded-xs flex items-center justify-center gap-1.5 shadow-xs transition-colors cursor-pointer"
            >
              <mat-icon class="text-[18px]!">chat</mat-icon>
              <span>WhatsApp Branch Copy</span>
            </button>

            <button
              type="button"
              (click)="cartService.closeReceiptModal()"
              class="w-full sm:w-auto px-6 py-2.5 bg-[#0c0b0b] hover:bg-neutral-800 text-white font-bold text-xs uppercase tracking-wider rounded-xs transition-colors cursor-pointer"
            >
              Done / New Order
            </button>
          </div>

        </div>
      </div>
    }
  `
})
export class OrderReceiptModal {
  cartService = inject(CartService);
}
