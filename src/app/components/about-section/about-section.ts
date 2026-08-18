import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-about-section',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, MatIconModule],
  template: `
    <section id="about" class="py-20 bg-[#FFF9EE] border-b border-[#F3EBDD]">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <!-- Image Collage matching chef picture (5 cols) -->
          <div class="lg:col-span-5 relative">
            <div class="grid grid-cols-2 gap-4">
              <!-- Chef Preparing food image 1 -->
              <div class="rounded-sm overflow-hidden shadow-xl border border-[#F3EBDD] bg-[#151515]">
                <img
                  src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=600&q=80"
                  alt="Head Chef Crafting Artisanal Pizza Dough"
                  class="w-full h-56 sm:h-64 object-cover hover:scale-105 transition-transform duration-500"
                  referrerpolicy="no-referrer"
                />
              </div>

              <!-- Chef Plating Gourmet Dish image 2 -->
              <div class="rounded-sm overflow-hidden shadow-xl border border-[#F3EBDD] bg-[#151515] mt-8">
                <img
                  src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=600&q=80"
                  alt="Pizza Chef Kitchen Flame Oven"
                  class="w-full h-56 sm:h-64 object-cover hover:scale-105 transition-transform duration-500"
                  referrerpolicy="no-referrer"
                />
              </div>
            </div>

            <!-- Golden Accent Floating Badge -->
            <div class="absolute -bottom-4 left-6 bg-[#151515] text-white p-4 rounded-sm border border-[#F5B51B]/40 shadow-2xl flex items-center gap-3">
              <div class="w-10 h-10 rounded-full bg-[#292929] border border-[#F5B51B] flex items-center justify-center text-[#F5B51B]">
                <mat-icon class="text-[22px]!">workspace_premium</mat-icon>
              </div>
              <div>
                <span class="text-[10px] uppercase font-extrabold text-[#F5B51B] block tracking-wider">Quality Guarantee</span>
                <span class="text-xs font-bold text-[#FFF9EE] uppercase font-serif">100% Halal & Fresh</span>
              </div>
            </div>
          </div>

          <!-- Text Story (7 cols) -->
          <div class="lg:col-span-7 space-y-5 lg:pl-6">
            <div>
              <span class="font-cursive text-4xl text-[#C91824] block">About</span>
              <h2 class="text-3xl sm:text-5xl font-bold font-serif text-[#151515] leading-tight">
                Pizza Chef Restaurant
              </h2>
              <p class="text-[#7F1018] font-urdu text-lg font-bold mt-1">ہمارا عزم: معیاری ذائقہ اور بہترین سروس</p>
            </div>

            <p class="text-neutral-700 text-sm sm:text-base leading-relaxed">
              At <strong class="text-[#151515] font-bold">Pizza Chef</strong>, our passion is serving exceptional gourmet pizzas, crispy broast chicken, artisanal burgers, and decadent shakes crafted from secret spices and hand-kneaded dough every morning.
            </p>

            <p class="text-neutral-700 text-sm sm:text-base leading-relaxed">
              With 3 bustling branches in <strong class="text-[#151515] font-bold">Kharian</strong> (Bashir & Sons Plaza), <strong class="text-[#151515] font-bold">Kotla Road</strong> (Bakri Petrol Pump), and <strong class="text-[#151515] font-bold">Gulyana</strong> (Near Bank Al-Habib), our dedicated chefs ensure every single order is delivered piping hot and cheese-pull fresh to your table or doorstep.
            </p>

            <!-- 4 Pillars Grid -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3">
              <div class="p-4 bg-white rounded-sm border border-[#F3EBDD] shadow-xs flex items-start gap-3.5 hover:border-[#C91824] transition-colors">
                <div class="w-10 h-10 rounded-full bg-[#F3EBDD] text-[#C91824] border border-[#D9B45B]/30 flex items-center justify-center shrink-0">
                  <mat-icon class="text-[20px]!">local_pizza</mat-icon>
                </div>
                <div>
                  <h4 class="text-xs font-bold text-[#151515] uppercase font-serif tracking-wider">Fresh Daily Dough</h4>
                  <p class="text-[12px] text-neutral-600 mt-0.5">Hand-kneaded fresh every single morning without preservatives.</p>
                </div>
              </div>

              <div class="p-4 bg-white rounded-sm border border-[#F3EBDD] shadow-xs flex items-start gap-3.5 hover:border-[#C91824] transition-colors">
                <div class="w-10 h-10 rounded-full bg-[#F3EBDD] text-[#C91824] border border-[#D9B45B]/30 flex items-center justify-center shrink-0">
                  <mat-icon class="text-[20px]!">clean_hands</mat-icon>
                </div>
                <div>
                  <h4 class="text-xs font-bold text-[#151515] uppercase font-serif tracking-wider">Spotless Hygiene</h4>
                  <p class="text-[12px] text-neutral-600 mt-0.5">Sanitized preparation stations and strict food-safety protocols.</p>
                </div>
              </div>

              <div class="p-4 bg-white rounded-sm border border-[#F3EBDD] shadow-xs flex items-start gap-3.5 hover:border-[#C91824] transition-colors">
                <div class="w-10 h-10 rounded-full bg-[#F3EBDD] text-[#C91824] border border-[#D9B45B]/30 flex items-center justify-center shrink-0">
                  <mat-icon class="text-[20px]!">timer</mat-icon>
                </div>
                <div>
                  <h4 class="text-xs font-bold text-[#151515] uppercase font-serif tracking-wider">Rapid Hot Delivery</h4>
                  <p class="text-[12px] text-neutral-600 mt-0.5">Dispatched in 30–45 minutes in insulated thermal delivery bags.</p>
                </div>
              </div>

              <div class="p-4 bg-white rounded-sm border border-[#F3EBDD] shadow-xs flex items-start gap-3.5 hover:border-[#C91824] transition-colors">
                <div class="w-10 h-10 rounded-full bg-[#F3EBDD] text-[#C91824] border border-[#D9B45B]/30 flex items-center justify-center shrink-0">
                  <mat-icon class="text-[20px]!">verified_user</mat-icon>
                </div>
                <div>
                  <h4 class="text-xs font-bold text-[#151515] uppercase font-serif tracking-wider">100% Halal Certified</h4>
                  <p class="text-[12px] text-neutral-600 mt-0.5">Premium quality chicken and genuine whole-milk mozzarella.</p>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  `
})
export class AboutSection {}
