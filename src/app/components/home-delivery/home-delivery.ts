import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { CartService } from '../../services/cart.service';
import { BRANCH_LOCATIONS } from '../../data/menu.data';

@Component({
  selector: 'app-home-delivery',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, MatIconModule],
  template: `
    <section id="locations" class="py-20 bg-[#151515] text-white relative overflow-hidden border-b border-[#7F1018]/40">
      
      <!-- Subtle vintage grain effect -->
      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <!-- Header -->
        <div class="text-center max-w-3xl mx-auto mb-14">
          <span class="font-cursive text-4xl text-[#F5B51B] block mb-1">Piping Hot & Fast</span>
          <h2 class="text-3xl sm:text-5xl font-bold font-serif text-[#FFF9EE] uppercase tracking-wide">
            Our Branches & Delivery Hubs
          </h2>
          <p class="text-neutral-300 text-sm sm:text-base mt-2 font-light">
            Directly connect with our regional kitchen hubs for prompt reservations or doorstep delivery.
          </p>
        </div>

        <!-- Delivery Highlights Strip -->
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-14">
          <div class="bg-[#292929] border border-white/10 p-5 rounded-sm flex items-center gap-4 shadow-sm">
            <div class="w-12 h-12 bg-[#151515] text-[#F5B51B] border border-[#F5B51B]/40 rounded-xs flex items-center justify-center shrink-0">
              <mat-icon class="text-[24px]!">speed</mat-icon>
            </div>
            <div>
              <h4 class="text-xs font-bold text-[#FFF9EE] uppercase tracking-wider font-serif">30 – 45 Minutes</h4>
              <p class="text-[11px] text-neutral-400 font-light">Rapid thermal-insulated dispatch</p>
            </div>
          </div>

          <div class="bg-[#292929] border border-white/10 p-5 rounded-sm flex items-center gap-4 shadow-sm">
            <div class="w-12 h-12 bg-[#151515] text-[#F5B51B] border border-[#F5B51B]/40 rounded-xs flex items-center justify-center shrink-0">
              <mat-icon class="text-[24px]!">verified</mat-icon>
            </div>
            <div>
              <h4 class="text-xs font-bold text-[#FFF9EE] uppercase tracking-wider font-serif">Fresh & Oven-Hot</h4>
              <p class="text-[11px] text-neutral-400 font-light">Guaranteed crisp artisan crust</p>
            </div>
          </div>

          <div class="bg-[#292929] border border-white/10 p-5 rounded-sm flex items-center gap-4 shadow-sm">
            <div class="w-12 h-12 bg-[#151515] text-[#F5B51B] border border-[#F5B51B]/40 rounded-xs flex items-center justify-center shrink-0">
              <mat-icon class="text-[24px]!">payments</mat-icon>
            </div>
            <div>
              <h4 class="text-xs font-bold text-[#FFF9EE] uppercase tracking-wider font-serif">COD & Digital Wallets</h4>
              <p class="text-[11px] text-neutral-400 font-light">Cash on delivery, JazzCash, EasyPaisa</p>
            </div>
          </div>
        </div>

        <!-- 3 Branch Cards Grid -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          @for (branch of branches; track branch.id) {
            <div
              [class]="cartService.selectedBranchId() === branch.id ? 'border-[#F5B51B] bg-[#292929] shadow-xl' : 'border-white/10 bg-[#292929] shadow-md'"
              class="p-6 sm:p-7 rounded-sm border flex flex-col justify-between transition-all group relative"
            >
              @if (cartService.selectedBranchId() === branch.id) {
                <div class="absolute -top-3 right-6 bg-[#F5B51B] text-[#151515] text-[10px] font-black px-3 py-0.5 uppercase tracking-wider rounded-xs shadow-xs">
                  Active Selected Branch
                </div>
              }

              <div>
                <!-- Branch Title -->
                <div class="flex items-center gap-3 mb-4">
                  <div class="w-10 h-10 bg-[#151515] text-[#F5B51B] border border-[#F5B51B]/40 rounded-xs flex items-center justify-center">
                    <mat-icon class="text-[22px]!">place</mat-icon>
                  </div>
                  <div>
                    <h3 class="text-xl font-bold text-[#FFF9EE] uppercase font-serif group-hover:text-[#F5B51B] transition-colors">
                      {{ branch.name }}
                    </h3>
                    @if (branch.urduName) {
                      <p class="text-xs font-urdu text-[#D9B45B] font-bold">{{ branch.urduName }}</p>
                    }
                  </div>
                </div>

                <!-- Exact Address -->
                <div class="bg-[#151515] p-4 rounded-sm border border-white/5 mb-5 text-xs text-neutral-300">
                  <div class="flex items-start gap-2">
                    <mat-icon class="text-[#F5B51B] text-[16px]! mt-0.5 shrink-0">location_on</mat-icon>
                    <span>{{ branch.address }}</span>
                  </div>
                  <div class="flex items-center gap-2 mt-2 pt-2 border-t border-white/5 text-neutral-400">
                    <mat-icon class="text-[#F5B51B] text-[16px]! shrink-0">schedule</mat-icon>
                    <span>{{ branch.timing }}</span>
                  </div>
                </div>

                <!-- Phone Numbers List -->
                <div class="space-y-2 mb-6">
                  <span class="text-[10px] font-bold uppercase text-neutral-400 tracking-wider block">
                    Direct Order & Delivery Numbers:
                  </span>
                  
                  @for (ph of branch.phones; track ph) {
                    <a
                      [href]="'tel:' + ph.replace(' ', '')"
                      class="flex items-center justify-between p-2.5 bg-[#151515] hover:bg-[#292929] rounded-xs border border-white/10 text-xs font-medium text-white hover:text-[#F5B51B] transition-colors"
                    >
                      <div class="flex items-center gap-2">
                        <mat-icon class="text-[#F5B51B] text-[16px]!">phone</mat-icon>
                        <span class="font-mono">{{ ph }}</span>
                      </div>
                      <span class="text-[9px] bg-[#C91824] hover:bg-[#7F1018] text-white px-2 py-0.5 font-bold uppercase tracking-wider rounded-xs">Call</span>
                    </a>
                  }
                </div>
              </div>

              <!-- Action Buttons -->
              <div class="space-y-2.5 pt-4 border-t border-white/10">
                <button
                  type="button"
                  (click)="cartService.setBranch(branch.id)"
                  [class]="cartService.selectedBranchId() === branch.id ? 'bg-[#C91824] text-white font-bold' : 'bg-transparent hover:bg-white/5 text-neutral-300 font-semibold border border-white/20'"
                  class="w-full py-2.5 text-xs uppercase tracking-wider rounded-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <mat-icon class="text-[16px]!">check_circle</mat-icon>
                  <span>{{ cartService.selectedBranchId() === branch.id ? 'Selected for Ordering' : 'Select This Branch' }}</span>
                </button>

                <a
                  [href]="'https://wa.me/' + branch.whatsapp + '?text=Hello%20Pizza%20Chef,%20I%20want%20to%20place%20an%20order%20from%20' + branch.name"
                  target="_blank"
                  class="w-full bg-emerald-700 hover:bg-emerald-600 text-white font-bold py-2.5 text-xs uppercase tracking-wider rounded-xs flex items-center justify-center gap-1.5 shadow-sm transition-colors text-center"
                >
                  <mat-icon class="text-[16px]!">chat</mat-icon>
                  <span>WhatsApp Order</span>
                </a>
              </div>

            </div>
          }
        </div>

      </div>
    </section>
  `
})
export class HomeDelivery {
  cartService = inject(CartService);
  branches = BRANCH_LOCATIONS;
}
