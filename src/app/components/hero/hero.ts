import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { CartService } from '../../services/cart.service';
import { NavigationService } from '../../services/navigation.service';

@Component({
  selector: 'app-hero',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, MatIconModule],
  template: `
    <section id="home" class="relative overflow-hidden bg-[#151515] text-white pt-16 pb-12 lg:pt-24 lg:pb-16 border-b border-[#7F1018]/40">
      
      <!-- Background Culinary Image with Dramatic Vignette Gradient -->
      <div class="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1920&q=80"
          alt="Artisanal Kitchen Spices & Oven"
          class="w-full h-full object-cover object-left opacity-25"
          referrerpolicy="no-referrer"
        />
        <div class="absolute inset-0 bg-gradient-to-r from-[#151515] via-[#151515]/90 to-[#7F1018]/40"></div>
        <div class="absolute inset-0 bg-gradient-to-t from-[#151515] via-transparent to-[#151515]/90"></div>
      </div>

      <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <!-- Hero Center Header & Callout -->
        <div class="text-center max-w-4xl mx-auto mb-16">
          <!-- Cursive Golden Script -->
          <p class="font-cursive text-5xl sm:text-6xl lg:text-7xl text-[#F5B51B] mb-1 animate-fadeIn drop-shadow-md">
            Pizza Chef
          </p>

          <!-- Main Bold Headline -->
          <h1 class="text-3xl sm:text-5xl lg:text-6xl font-bold font-serif text-[#FFF9EE] tracking-widest uppercase mb-4 leading-tight">
            BEST PIZZA & RESTAURANT
          </h1>

          <!-- Urdu & English Subtitle -->
          <p class="text-[#F5B51B] font-urdu text-lg sm:text-xl font-bold mb-2">
            ہر لقمہ لذیذ • معیاری ذائقہ، تازہ آٹا اور خالص اجزاء
          </p>

          <p class="text-neutral-300 text-sm sm:text-base max-w-2xl mx-auto font-light leading-relaxed mb-8">
            Experience authentic premier pizzas, golden crispy fried chicken, gourmet burgers, and artisan shakes made fresh on every single order.
          </p>

          <!-- Luxury Action Buttons -->
          <div class="flex flex-wrap items-center justify-center gap-4">
            <button
              id="hero-explore-menu-cta"
              type="button"
              (click)="navService.openMenu('all')"
              class="bg-[#C91824] hover:bg-[#7F1018] text-white font-bold text-xs sm:text-sm uppercase tracking-widest px-8 py-3.5 rounded-xs shadow-xl hover:shadow-[#C91824]/35 transition-all flex items-center gap-2 cursor-pointer group"
            >
              <mat-icon class="text-[18px]!">restaurant_menu</mat-icon>
              <span>Explore Menu</span>
              <mat-icon class="text-[#F5B51B] group-hover:translate-x-1 transition-transform text-[16px]!">arrow_forward</mat-icon>
            </button>

            <button
              id="hero-view-deals-cta"
              type="button"
              (click)="navService.openCategory('deals')"
              class="bg-[#F5B51B] hover:bg-[#D9B45B] text-[#151515] font-extrabold text-xs sm:text-sm uppercase tracking-widest px-8 py-3.5 rounded-xs shadow-xl hover:shadow-[#F5B51B]/35 transition-all flex items-center gap-2 cursor-pointer"
            >
              <mat-icon class="text-[#151515] text-[18px]!">stars</mat-icon>
              <span>Special Deals</span>
            </button>

            <a
              id="hero-call-now-cta"
              [href]="'tel:' + cartService.selectedBranch().phones[0].replace(' ', '')"
              class="text-neutral-300 hover:text-[#F5B51B] text-xs font-semibold uppercase tracking-wider py-2 transition-colors flex items-center gap-1.5"
            >
              <mat-icon class="text-[#F5B51B] text-[18px]!">phone</mat-icon>
              <span>{{ cartService.selectedBranch().name }}: {{ cartService.selectedBranch().phones[0] }}</span>
            </a>
          </div>
        </div>

        <!-- Signature 4-Dish Circular Thumbnail Carousel -->
        <div class="pt-8 border-t border-white/10">
          <div class="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
            
            <!-- Dish 1: Pizza -->
            <button
              type="button"
              (click)="navService.openCategory('pizza')"
              class="flex flex-col items-center text-center group cursor-pointer"
            >
              <div class="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-[#F5B51B] group-hover:border-[#C91824] shadow-lg mb-3 bg-[#292929] group-hover:scale-105 transition-all duration-300">
                <img
                  src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=300&q=80"
                  alt="Chicken Tikka & Behari Kabab Pizza"
                  class="w-full h-full object-cover"
                  referrerpolicy="no-referrer"
                />
              </div>
              <h3 class="text-sm font-bold text-white group-hover:text-[#F5B51B] transition-colors font-serif">
                Chicken Tikka Pizza
              </h3>
              <p class="text-[11px] text-neutral-400 mt-0.5 line-clamp-1">
                Tikka Chicken, Mozzarella, Olives
              </p>
            </button>

            <!-- Dish 2: Chicken -->
            <button
              type="button"
              (click)="navService.openCategory('chicken')"
              class="flex flex-col items-center text-center group cursor-pointer"
            >
              <div class="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-[#F5B51B] group-hover:border-[#C91824] shadow-lg mb-3 bg-[#292929] group-hover:scale-105 transition-all duration-300">
                <img
                  src="https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=300&q=80"
                  alt="Golden Crispy Fried Broast"
                  class="w-full h-full object-cover"
                  referrerpolicy="no-referrer"
                />
              </div>
              <h3 class="text-sm font-bold text-white group-hover:text-[#F5B51B] transition-colors font-serif">
                Crispy Fried Broast
              </h3>
              <p class="text-[11px] text-neutral-400 mt-0.5 line-clamp-1">
                Prime Crispy Chicken, Fries & Dip
              </p>
            </button>

            <!-- Dish 3: Burgers -->
            <button
              type="button"
              (click)="navService.openCategory('burgers')"
              class="flex flex-col items-center text-center group cursor-pointer"
            >
              <div class="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-[#F5B51B] group-hover:border-[#C91824] shadow-lg mb-3 bg-[#292929] group-hover:scale-105 transition-all duration-300">
                <img
                  src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=300&q=80"
                  alt="Zinger & Mighty Thunder Burger"
                  class="w-full h-full object-cover"
                  referrerpolicy="no-referrer"
                />
              </div>
              <h3 class="text-sm font-bold text-white group-hover:text-[#F5B51B] transition-colors font-serif">
                Zinger & Mighty Burgers
              </h3>
              <p class="text-[11px] text-neutral-400 mt-0.5 line-clamp-1">
                Crispy Fillet, Fresh Lettuce & Sauce
              </p>
            </button>

            <!-- Dish 4: Platters & Sides -->
            <button
              type="button"
              (click)="navService.openCategory('sides')"
              class="flex flex-col items-center text-center group cursor-pointer"
            >
              <div class="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-[#F5B51B] group-hover:border-[#C91824] shadow-lg mb-3 bg-[#292929] group-hover:scale-105 transition-all duration-300">
                <img
                  src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=300&q=80"
                  alt="Pizza Chef Special Platter Box"
                  class="w-full h-full object-cover"
                  referrerpolicy="no-referrer"
                />
              </div>
              <h3 class="text-sm font-bold text-white group-hover:text-[#F5B51B] transition-colors font-serif">
                Special Platter Box
              </h3>
              <p class="text-[11px] text-neutral-400 mt-0.5 line-clamp-1">
                Burger, Wings, Rice & Fries
              </p>
            </button>

          </div>
        </div>

      </div>
    </section>
  `
})
export class Hero {
  cartService = inject(CartService);
  navService = inject(NavigationService);
}
