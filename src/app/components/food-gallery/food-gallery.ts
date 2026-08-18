import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';

interface GalleryImage {
  url: string;
  title: string;
  category: string;
}

@Component({
  selector: 'app-food-gallery',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, MatIconModule],
  template: `
    <section class="py-20 bg-[#151515] border-b border-[#7F1018]/40 text-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <!-- Header -->
        <div class="text-center max-w-3xl mx-auto mb-14">
          <span class="font-cursive text-4xl text-[#F5B51B] block mb-1">Visual Feast</span>
          <h2 class="text-3xl sm:text-5xl font-bold font-serif text-[#FFF9EE] uppercase tracking-wide">
            Fresh From The Master Oven
          </h2>
          <p class="text-neutral-300 text-sm sm:text-base mt-2 font-light">
            Every pizza, artisan burger, and grill platter is crafted fresh with impeccable hygiene and authentic passion.
          </p>
        </div>

        <!-- Mosaic Gallery Grid -->
        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          @for (img of galleryImages; track img.url) {
            <button
              type="button"
              (click)="selectedImage.set(img)"
              class="relative aspect-square overflow-hidden cursor-pointer group bg-[#292929] border border-white/10 hover:border-[#F5B51B] rounded-sm shadow-sm p-0 text-left w-full focus:outline-hidden transition-all duration-300"
              [attr.aria-label]="img.title"
            >
              <img
                [src]="img.url"
                [alt]="img.title"
                class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                referrerpolicy="no-referrer"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-[#151515] via-[#151515]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 text-white">
                <span class="text-[9px] uppercase font-extrabold text-[#F5B51B] tracking-widest">{{ img.category }}</span>
                <span class="text-xs font-bold uppercase font-serif text-[#FFF9EE]">{{ img.title }}</span>
              </div>
            </button>
          }
        </div>

        <!-- Lightbox Modal -->
        @if (selectedImage()) {
          <div
            class="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn"
          >
            <!-- Backdrop Click Area -->
            <button
              type="button"
              (click)="selectedImage.set(null)"
              class="absolute inset-0 w-full h-full bg-transparent border-0 cursor-default"
              aria-label="Close image preview backdrop"
            ></button>

            <!-- Lightbox Container -->
            <div class="relative z-10 max-w-3xl w-full bg-[#292929] border border-[#F5B51B]/40 rounded-sm shadow-2xl overflow-hidden">
              <div class="relative aspect-16/10 bg-black">
                <img
                  [src]="selectedImage()?.url"
                  [alt]="selectedImage()?.title"
                  class="w-full h-full object-cover"
                  referrerpolicy="no-referrer"
                />
              </div>
              <div class="p-5 flex items-center justify-between bg-[#292929] border-t border-white/10 text-white">
                <div>
                  <span class="text-[10px] font-bold text-[#F5B51B] uppercase tracking-widest block">{{ selectedImage()?.category }}</span>
                  <h4 class="text-base font-bold font-serif uppercase text-[#FFF9EE]">{{ selectedImage()?.title }}</h4>
                </div>
                <button
                  type="button"
                  (click)="selectedImage.set(null)"
                  class="w-9 h-9 rounded-xs border border-white/20 bg-[#151515] hover:bg-[#C91824] hover:text-white text-neutral-300 flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Close image preview"
                >
                  <mat-icon class="text-[20px]!">close</mat-icon>
                </button>
              </div>
            </div>
          </div>
        }

      </div>
    </section>
  `
})
export class FoodGallery {
  selectedImage = signal<GalleryImage | null>(null);

  galleryImages: GalleryImage[] = [
    {
      url: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80',
      title: 'Chicken Tikka & Behari Kabab Pizza',
      category: 'Premier Pizza'
    },
    {
      url: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
      title: 'Crispy Double Zinger Burger',
      category: 'Burgers'
    },
    {
      url: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=800&q=80',
      title: 'Golden Crispy Fried Broast',
      category: 'Chicken Broast'
    },
    {
      url: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=800&q=80',
      title: 'Signature Double Beast Pizza',
      category: 'Special Promo'
    },
    {
      url: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=800&q=80',
      title: 'Cheesy Loaded Beast Fries',
      category: 'Fries & Sides'
    },
    {
      url: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80',
      title: 'Pizza Chef Special Platter Box',
      category: 'Platters'
    },
    {
      url: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=800&q=80',
      title: 'KitKat & Oreo Gourmet Shakes',
      category: 'Desserts & Shakes'
    },
    {
      url: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80',
      title: 'Juicy Grilled Burger with Cheese',
      category: 'Burgers'
    }
  ];
}
