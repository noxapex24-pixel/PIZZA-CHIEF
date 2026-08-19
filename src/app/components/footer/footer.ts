import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { BRANCH_LOCATIONS, FastFoodCategoryKey } from '../../data/menu.data';
import { NavigationService } from '../../services/navigation.service';
import { CmsAuthService } from '../../services/cms-auth.service';

@Component({
  selector: 'app-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, MatIconModule],
  template: `
    <footer class="bg-[#151515] text-neutral-300 pt-20 pb-12 border-t border-[#7F1018]/40">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-white/10">
          
          <!-- Col 1: Brand Info (4 cols) -->
          <div class="lg:col-span-4 space-y-5">
            <div class="flex items-center gap-3">
              <div class="flex items-center justify-center w-11 h-11 bg-[#292929] text-[#F5B51B] border border-[#F5B51B]/40 rounded-xs shadow-sm">
                <mat-icon class="text-[26px]!">local_pizza</mat-icon>
              </div>
              <div>
                <span class="text-2xl font-bold text-[#FFF9EE] font-serif uppercase tracking-wider">PIZZA CHEF</span>
                <span class="font-cursive text-xl text-[#F5B51B] block -mt-1">Every Bite Yummy</span>
              </div>
            </div>

            <p class="text-xs text-neutral-400 leading-relaxed max-w-sm font-light">
              Kharian's premier artisan pizzeria and fast food destination. Crafting hand-tossed pizzas, flame-grilled burgers, crispy broast, and rich milk shakes across Kharian, Kotla Road, and Gulyana.
            </p>

            <div class="flex flex-wrap items-center gap-2 pt-2">
              <span class="inline-flex items-center gap-1.5 bg-[#292929] border border-white/10 text-[#F5B51B] text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-xs">
                <mat-icon class="text-[14px]!">verified</mat-icon> 100% Halal Certified
              </span>
              <span class="inline-flex items-center gap-1.5 bg-[#292929] border border-white/10 text-neutral-300 text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-xs">
                <mat-icon class="text-[14px]! text-[#F5B51B]">schedule</mat-icon> Daily 12 PM - 2 AM
              </span>
            </div>
          </div>

          <!-- Col 2: Quick Links (2 cols) -->
          <div class="lg:col-span-2 space-y-4">
            <h4 class="text-xs font-bold text-[#FFF9EE] uppercase tracking-widest border-b border-white/10 pb-2 font-serif">Explore Menu</h4>
            <ul class="space-y-2.5 text-xs font-light text-neutral-400">
              <li>
                <button (click)="openCategory('pizza')" class="hover:text-[#F5B51B] transition-colors cursor-pointer text-left">
                  Pizzas & Stuffed Crust
                </button>
              </li>
              <li>
                <button (click)="openCategory('burgers')" class="hover:text-[#F5B51B] transition-colors cursor-pointer text-left">
                  Burgers & Combos
                </button>
              </li>
              <li>
                <button (click)="openCategory('chicken')" class="hover:text-[#F5B51B] transition-colors cursor-pointer text-left">
                  Fried Chicken & Wings
                </button>
              </li>
              <li>
                <button (click)="openCategory('deals')" class="hover:text-[#F5B51B] transition-colors cursor-pointer text-left">
                  Special Value Deals
                </button>
              </li>
              <li>
                <button (click)="openCategory('sides')" class="hover:text-[#F5B51B] transition-colors cursor-pointer text-left">
                  Sides & Platters
                </button>
              </li>
              <li>
                <button (click)="openCategory('drinks')" class="hover:text-[#F5B51B] transition-colors cursor-pointer text-left">
                  Gourmet Shakes & Drinks
                </button>
              </li>
            </ul>
          </div>

          <!-- Col 3: Branches & Delivery (6 cols) -->
          <div class="lg:col-span-6 space-y-4">
            <h4 class="text-xs font-bold text-[#FFF9EE] uppercase tracking-widest border-b border-white/10 pb-2 font-serif">Our Branch Hubs</h4>
            
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
              @for (branch of branches; track branch.id) {
                <div class="bg-[#292929] border border-white/10 rounded-sm p-3.5 space-y-2 text-xs hover:border-[#F5B51B]/50 transition-all">
                  <div class="flex items-center gap-1 text-[#F5B51B] font-bold uppercase tracking-wider text-[11px] font-serif">
                    <mat-icon class="text-[14px]!">place</mat-icon>
                    <span>{{ branch.name }}</span>
                  </div>
                  <p class="text-[11px] text-neutral-400 line-clamp-2 font-light">{{ branch.address }}</p>
                  
                  <div class="pt-1 space-y-0.5 border-t border-white/5">
                    @for (phone of branch.phones; track phone) {
                      <a [href]="'tel:' + phone.replace(' ', '')" class="text-[11px] font-mono text-neutral-300 hover:text-[#F5B51B] block">
                        {{ phone }}
                      </a>
                    }
                  </div>
                </div>
              }
            </div>
          </div>

        </div>

        <!-- Bottom Copyright & CMS link -->
        <div class="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500 font-light">
          <p>© 2026 Pizza Chef. All Rights Reserved. Every Bite Yummy.</p>
          <div class="flex items-center gap-4">
            <button (click)="navService.goToHome()" class="hover:text-[#F5B51B] transition-colors cursor-pointer">Back to Top</button>
            <span>•</span>
            <button (click)="navService.goToHome('locations')" class="hover:text-[#F5B51B] transition-colors cursor-pointer">Branch Directory</button>
            <span>•</span>
            <button (click)="navService.openCms()" class="hover:text-[#F5B51B] text-neutral-400 flex items-center gap-1 transition-colors cursor-pointer">
              <mat-icon class="text-[13px]! text-[#F5B51B]">admin_panel_settings</mat-icon>
              <span>Staff CMS</span>
            </button>
          </div>
        </div>

      </div>
    </footer>
  `
})
export class Footer {
  navService = inject(NavigationService);
  cmsAuth = inject(CmsAuthService);
  branches = BRANCH_LOCATIONS;

  openCategory(category: FastFoodCategoryKey) {
    this.navService.openCategory(category);
  }
}
