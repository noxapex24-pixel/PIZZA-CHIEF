import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { FAST_FOOD_CATEGORIES, FastFoodCategoryKey } from '../../data/menu.data';
import { NavigationService } from '../../services/navigation.service';

@Component({
  selector: 'app-explore-categories',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, MatIconModule],
  template: `
    <section id="categories" class="py-16 sm:py-20 bg-[#FFF9EE] border-b border-[#F3EBDD]">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <!-- Section Header -->
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div class="inline-flex items-center gap-2 bg-[#F3EBDD] text-[#C91824] px-3 py-1 rounded-xs text-xs font-bold uppercase tracking-widest mb-2 border border-[#D9B45B]/30">
              <mat-icon class="text-[16px]!">restaurant_menu</mat-icon>
              <span>Fast Food Menu Categories</span>
            </div>
            <h2 class="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-[#151515] uppercase tracking-wide">
              Explore Our Menu
            </h2>
            <p class="text-neutral-600 text-sm sm:text-base mt-1 font-light max-w-xl">
              Select your favorite category to view the complete artisanal menu, customized sizes, and fresh deals.
            </p>
          </div>

          <!-- Quick Explore All Menu CTA -->
          <button
            id="categories-explore-all-btn"
            type="button"
            (click)="navService.openMenu('all')"
            class="inline-flex items-center gap-2 bg-[#151515] hover:bg-[#C91824] text-[#FFF9EE] font-bold text-xs uppercase tracking-widest px-6 py-3.5 rounded-xs transition-all duration-300 shadow-md self-start md:self-auto group cursor-pointer"
          >
            <span>View Full Menu (60+ Items)</span>
            <mat-icon class="text-[#F5B51B] group-hover:text-white group-hover:translate-x-1 transition-all text-[18px]!">arrow_forward</mat-icon>
          </button>
        </div>

        <!-- 6 Core Fast-Food Categories Grid -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          @for (cat of categories; track cat.key) {
            <button
              type="button"
              (click)="onCategoryClick(cat.key)"
              class="group relative bg-[#F3EBDD]/60 hover:bg-white rounded-sm border border-[#D9B45B]/30 hover:border-[#C91824] p-6 shadow-xs hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden flex flex-col justify-between text-left w-full"
            >
              <!-- Top Header: Emoji + Title + Item count -->
              <div class="w-full">
                <div class="flex items-center justify-between gap-3 mb-3">
                  <div class="w-12 h-12 rounded-full bg-[#151515] text-[#F5B51B] flex items-center justify-center text-xl shadow-md group-hover:bg-[#C91824] group-hover:text-white transition-colors">
                    <span class="text-2xl leading-none">{{ cat.emoji }}</span>
                  </div>

                  <span class="bg-white/80 group-hover:bg-[#151515] text-neutral-800 group-hover:text-[#F5B51B] text-[11px] font-bold px-2.5 py-1 rounded-xs uppercase tracking-wider transition-colors border border-[#D9B45B]/30">
                    {{ cat.itemCountLabel }}
                  </span>
                </div>

                <h3 class="text-2xl font-bold font-serif text-[#151515] group-hover:text-[#C91824] transition-colors uppercase">
                  {{ cat.label }}
                </h3>
                
                @if (cat.urduLabel) {
                  <p class="text-xs font-urdu text-[#7F1018] font-bold mb-2">{{ cat.urduLabel }}</p>
                }

                <p class="text-neutral-600 text-xs sm:text-sm font-light leading-relaxed mb-4">
                  {{ cat.description }}
                </p>
              </div>

              <!-- Visual Photo Card + CTA Strip -->
              <div class="w-full">
                <div class="relative aspect-16/9 rounded-sm overflow-hidden mb-4 bg-[#151515] border border-black/5">
                  <img
                    [src]="cat.image"
                    [alt]="cat.label"
                    class="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                    referrerpolicy="no-referrer"
                  />
                  <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>
                  
                  <span class="absolute bottom-2 left-2 text-[10px] uppercase font-bold tracking-widest text-[#FFF9EE] bg-[#151515]/80 px-2 py-0.5 rounded-xs backdrop-blur-xs">
                    {{ cat.tagline }}
                  </span>
                </div>

                <!-- Explore Category Button -->
                <div class="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#C91824] group-hover:text-[#7F1018] pt-2 border-t border-neutral-300/60 w-full">
                  <span>Explore {{ cat.label }}</span>
                  <mat-icon class="text-[16px]! group-hover:translate-x-1 transition-transform">arrow_forward</mat-icon>
                </div>
              </div>

            </button>
          }
        </div>

      </div>
    </section>
  `
})
export class ExploreCategories {
  navService = inject(NavigationService);
  categories = FAST_FOOD_CATEGORIES;

  onCategoryClick(key: FastFoodCategoryKey) {
    this.navService.openCategory(key);
  }
}
