import { ChangeDetectionStrategy, Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MenuService } from '../../services/menu.service';
import { CmsAuthService } from '../../services/cms-auth.service';
import { NavigationService } from '../../services/navigation.service';
import {
  MenuItem,
  FAST_FOOD_CATEGORIES,
  FastFoodCategoryKey,
  mapItemToFastFoodCategory
} from '../../data/menu.data';

@Component({
  selector: 'app-cms-admin',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, ReactiveFormsModule, MatIconModule],
  template: `
    <div id="cms-portal-container" class="min-h-screen bg-[#FFF9EE] text-[#292929] pb-20 font-sans">
      
      <!-- ================= LOGIN SCREEN (WHEN NOT AUTHENTICATED) ================= -->
      @if (!cmsAuth.isAuthenticated()) {
        <div class="min-h-[85vh] flex items-center justify-center px-4 py-12">
          <div class="max-w-md w-full bg-[#151515] border-2 border-[#7F1018] rounded-sm p-8 shadow-2xl text-white">
            
            <!-- Branding Header -->
            <div class="text-center mb-8">
              <div class="w-16 h-16 rounded-full bg-[#C91824] border-2 border-[#F5B51B] flex items-center justify-center mx-auto mb-3 shadow-lg">
                <mat-icon class="text-3xl text-white">admin_panel_settings</mat-icon>
              </div>
              <h1 class="text-2xl font-bold font-serif text-[#FFF9EE] uppercase tracking-wider">
                Pizza Chef CMS
              </h1>
              <p class="text-xs text-[#F5B51B] uppercase tracking-widest mt-1">
                Restaurant Menu & Price Management
              </p>
              <p class="text-xs text-neutral-400 font-light mt-2">
                Authorized staff sign-in to modify menu items, prices, and upload dish PNG pictures.
              </p>
            </div>

            <!-- Login Error Banner -->
            @if (cmsAuth.loginError()) {
              <div class="mb-5 p-3.5 bg-[#C91824]/20 border border-[#C91824] rounded-xs text-xs text-red-200 flex items-start gap-2 animate-shake">
                <mat-icon class="text-[18px]! text-[#C91824] shrink-0">error_outline</mat-icon>
                <span>{{ cmsAuth.loginError() }}</span>
              </div>
            }

            <!-- Login Form -->
            <form [formGroup]="loginForm" (ngSubmit)="onLoginSubmit()" class="space-y-4">
              <div>
                <label for="cms-username" class="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                  Username
                </label>
                <div class="relative">
                  <mat-icon class="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500 text-[18px]!">person</mat-icon>
                  <input
                    id="cms-username"
                    type="text"
                    formControlName="username"
                    placeholder="Enter admin username"
                    class="w-full pl-10 pr-4 py-2.5 bg-[#292929] border border-neutral-700 focus:border-[#F5B51B] rounded-xs text-sm text-white focus:outline-hidden transition-colors"
                  />
                </div>
              </div>

              <div>
                <label for="cms-password" class="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                  Password
                </label>
                <div class="relative">
                  <mat-icon class="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500 text-[18px]!">lock</mat-icon>
                  <input
                    id="cms-password"
                    type="password"
                    formControlName="password"
                    placeholder="••••••••••••"
                    autocomplete="current-password"
                    class="w-full pl-10 pr-4 py-2.5 bg-[#292929] border border-neutral-700 focus:border-[#F5B51B] rounded-xs text-sm text-white focus:outline-hidden transition-colors tracking-widest"
                  />
                </div>
              </div>

              <button
                id="cms-login-submit-btn"
                type="submit"
                [disabled]="loginForm.invalid"
                class="w-full py-3.5 bg-[#C91824] hover:bg-[#7F1018] disabled:opacity-50 text-white font-bold text-xs uppercase tracking-widest rounded-xs shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer mt-6"
              >
                <mat-icon class="text-[18px]!">lock_open</mat-icon>
                <span>Access CMS Portal</span>
              </button>
            </form>

            <div class="mt-6 pt-6 border-t border-white/10 text-center">
              <button
                type="button"
                (click)="navService.goToHome()"
                class="text-xs text-neutral-400 hover:text-[#F5B51B] transition-colors flex items-center justify-center gap-1 mx-auto cursor-pointer"
              >
                <mat-icon class="text-[16px]!">arrow_back</mat-icon>
                <span>Return to Live Website</span>
              </button>
            </div>

          </div>
        </div>
      } @else {
        <!-- ================= AUTHENTICATED CMS DASHBOARD ================= -->
        
        <!-- CMS Top Banner & Controls -->
        <header class="bg-[#151515] text-white border-b-2 border-[#C91824] sticky top-0 z-30 shadow-xl">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
            <div class="flex flex-wrap items-center justify-between gap-4">
              
              <!-- Left: Brand & Title -->
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-full bg-[#C91824] border border-[#F5B51B] flex items-center justify-center text-white shadow-md">
                  <mat-icon class="text-xl">edit_note</mat-icon>
                </div>
                <div>
                  <div class="flex items-center gap-2">
                    <span class="text-lg font-bold font-serif uppercase tracking-wider text-[#FFF9EE]">
                      Pizza Chef CMS
                    </span>
                    <span class="bg-[#292929] text-[#F5B51B] border border-[#F5B51B]/30 px-2 py-0.5 text-[10px] font-bold uppercase rounded-xs">
                      Live Manager
                    </span>
                  </div>
                  <p class="text-[11px] text-neutral-400">
                    Auto-saved to browser storage • Last update: {{ menuService.lastUpdated() }}
                  </p>
                </div>
              </div>

              <!-- Right Actions -->
              <div class="flex flex-wrap items-center gap-2 sm:gap-3">
                
                <!-- Add New Item Button -->
                <button
                  id="cms-add-new-item-btn"
                  type="button"
                  (click)="openCreateModal()"
                  class="bg-[#C91824] hover:bg-[#7F1018] text-white font-bold text-xs uppercase tracking-wider px-4 py-2 rounded-xs shadow-sm flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  <mat-icon class="text-[18px]!">add_circle</mat-icon>
                  <span>Add New Item</span>
                </button>

                <!-- View Live Site Button -->
                <button
                  id="cms-view-live-site-btn"
                  type="button"
                  (click)="navService.openMenu('all')"
                  class="bg-[#292929] hover:bg-[#333333] text-[#F5B51B] font-bold text-xs uppercase tracking-wider px-3.5 py-2 rounded-xs border border-[#F5B51B]/30 flex items-center gap-1.5 transition-colors cursor-pointer"
                  title="Test Live Website View"
                >
                  <mat-icon class="text-[18px]!">visibility</mat-icon>
                  <span class="hidden sm:inline">View Live Menu</span>
                </button>

                <!-- Reset Defaults Button -->
                <button
                  id="cms-reset-defaults-btn"
                  type="button"
                  (click)="confirmResetDefaults()"
                  class="bg-[#292929] hover:bg-neutral-800 text-neutral-300 hover:text-red-400 text-xs px-3 py-2 rounded-xs border border-white/10 flex items-center gap-1 transition-colors cursor-pointer"
                  title="Reset to Factory Defaults"
                >
                  <mat-icon class="text-[16px]!">restore</mat-icon>
                  <span class="hidden md:inline">Reset Defaults</span>
                </button>

                <!-- Logout Button -->
                <button
                  id="cms-logout-btn"
                  type="button"
                  (click)="logout()"
                  class="bg-[#7F1018] hover:bg-[#C91824] text-white text-xs font-bold uppercase tracking-wider px-3 py-2 rounded-xs transition-colors flex items-center gap-1 cursor-pointer"
                  title="Sign Out of CMS"
                >
                  <mat-icon class="text-[16px]!">logout</mat-icon>
                  <span class="hidden sm:inline">Logout</span>
                </button>

              </div>

            </div>
          </div>

          <!-- Quick Stats Bar -->
          <div class="bg-[#0f0f0f] border-t border-white/5 py-2 px-4 text-xs text-neutral-400">
            <div class="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
              <div class="flex items-center gap-6">
                <span class="flex items-center gap-1.5">
                  <mat-icon class="text-[#F5B51B] text-[16px]!">inventory_2</mat-icon>
                  <strong class="text-white">{{ menuService.totalItemsCount() }}</strong> Menu Items
                </span>
                <span class="flex items-center gap-1.5">
                  <mat-icon class="text-[#C91824] text-[16px]!">category</mat-icon>
                  <strong class="text-white">6</strong> Fast Food Categories
                </span>
                <span class="hidden sm:flex items-center gap-1.5">
                  <mat-icon class="text-emerald-400 text-[16px]!">check_circle</mat-icon>
                  PNG Uploads Supported (No Links Required)
                </span>
              </div>

              <!-- Toast notification placeholder -->
              @if (notificationMessage()) {
                <div class="text-emerald-400 font-bold flex items-center gap-1 animate-fadeIn">
                  <mat-icon class="text-[16px]!">done</mat-icon>
                  <span>{{ notificationMessage() }}</span>
                </div>
              }
            </div>
          </div>
        </header>

        <!-- Main CMS Workspace -->
        <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
          
          <!-- Category Filter Tabs & Live Search Bar -->
          <div class="bg-[#F3EBDD] border border-[#D9B45B]/40 rounded-sm p-4 sm:p-6 mb-8 shadow-xs">
            <div class="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
              
              <!-- Fast-Food Category Filter Tabs -->
              <div class="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                <button
                  type="button"
                  (click)="activeCmsCategory.set('all')"
                  [class]="activeCmsCategory() === 'all' ? 'bg-[#C91824] text-white font-bold' : 'bg-white text-neutral-800 hover:bg-neutral-100 font-medium border border-neutral-300'"
                  class="px-3.5 py-2 text-xs uppercase tracking-wider rounded-xs whitespace-nowrap transition-all cursor-pointer shrink-0"
                >
                  All ({{ menuService.totalItemsCount() }})
                </button>

                @for (cat of fastFoodCategories; track cat.key) {
                  <button
                    type="button"
                    (click)="activeCmsCategory.set(cat.key)"
                    [class]="activeCmsCategory() === cat.key ? 'bg-[#C91824] text-white font-bold' : 'bg-white text-neutral-800 hover:bg-neutral-100 font-medium border border-neutral-300'"
                    class="flex items-center gap-1.5 px-3.5 py-2 text-xs uppercase tracking-wider rounded-xs whitespace-nowrap transition-all cursor-pointer shrink-0"
                  >
                    <span>{{ cat.emoji }}</span>
                    <span>{{ cat.label }}</span>
                  </button>
                }
              </div>

              <!-- Search Bar in CMS -->
              <div class="relative w-full md:w-80">
                <mat-icon class="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 text-[18px]!">search</mat-icon>
                <input
                  type="text"
                  [value]="cmsSearchQuery()"
                  (input)="onSearchInput($event)"
                  placeholder="Filter by name, Urdu, or ingredient..."
                  class="w-full pl-9 pr-8 py-2 bg-white border border-neutral-300 rounded-xs text-xs font-medium text-[#151515] placeholder:text-neutral-400 focus:outline-hidden focus:border-[#C91824]"
                />
                @if (cmsSearchQuery()) {
                  <button
                    type="button"
                    (click)="cmsSearchQuery.set('')"
                    class="absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-800 cursor-pointer"
                  >
                    <mat-icon class="text-[16px]!">close</mat-icon>
                  </button>
                }
              </div>

            </div>
          </div>

          <!-- Items Table / Grid Header -->
          <div class="flex items-center justify-between mb-4 pb-2 border-b border-neutral-300 text-xs font-bold uppercase tracking-wider text-neutral-600">
            <div class="flex items-center gap-2">
              <mat-icon class="text-[#C91824] text-[18px]!">format_list_bulleted</mat-icon>
              <span>Showing {{ filteredCmsItems().length }} Menu Items</span>
            </div>
            <span class="text-neutral-500 font-normal">Click "Upload PNG" to change photo instantly from your computer</span>
          </div>

          <!-- Menu Items List -->
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            @for (item of filteredCmsItems(); track item.id) {
              <div class="bg-white border border-[#F3EBDD] hover:border-[#C91824] rounded-sm p-4 shadow-xs hover:shadow-md transition-all flex flex-col justify-between group">
                
                <div>
                  <!-- Top: Photo + Quick PNG upload trigger + Badges -->
                  <div class="relative aspect-16/9 rounded-sm overflow-hidden bg-[#151515] mb-3 border border-neutral-200">
                    <img
                      [src]="item.image"
                      [alt]="item.name"
                      class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      referrerpolicy="no-referrer"
                    />

                    <!-- PNG Upload Overlay on Image -->
                    <label
                      class="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center text-white cursor-pointer transition-opacity backdrop-blur-2xs p-2 text-center"
                      title="Upload new PNG image from file"
                    >
                      <mat-icon class="text-2xl text-[#F5B51B] mb-1">add_photo_alternate</mat-icon>
                      <span class="text-[11px] font-bold uppercase tracking-wider">Change PNG Image</span>
                      <span class="text-[9px] text-neutral-300">Select file from device</span>
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp,image/jpg"
                        (change)="onDirectImageUpload($event, item.id)"
                        class="hidden"
                      />
                    </label>

                    <!-- Category Badge -->
                    <span class="absolute top-2 left-2 bg-[#151515]/90 text-[#F5B51B] border border-[#F5B51B]/40 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider rounded-xs backdrop-blur-xs">
                      {{ item.category }}
                    </span>

                    @if (item.spicy) {
                      <span class="absolute top-2 right-2 bg-[#C91824] text-white text-[9px] font-bold px-1.5 py-0.5 uppercase tracking-wider rounded-xs">
                        Spicy
                      </span>
                    }
                  </div>

                  <!-- Details -->
                  <div class="mb-3">
                    <div class="flex items-start justify-between gap-2">
                      <h3 class="text-base font-bold text-[#151515] font-serif leading-snug">
                        {{ item.name }}
                      </h3>
                      <button
                        type="button"
                        (click)="openEditModal(item)"
                        class="text-neutral-400 hover:text-[#C91824] p-1 cursor-pointer"
                        title="Edit Details"
                      >
                        <mat-icon class="text-[18px]!">edit</mat-icon>
                      </button>
                    </div>

                    @if (item.urduName) {
                      <p class="text-xs font-urdu text-[#7F1018] font-bold">{{ item.urduName }}</p>
                    }

                    <p class="text-neutral-500 text-xs line-clamp-2 mt-1 font-light">
                      {{ item.ingredients || item.description || 'No description provided' }}
                    </p>
                  </div>
                </div>

                <!-- Price Management Box -->
                <div class="pt-3 border-t border-neutral-200">
                  
                  <!-- If Multi-Size Options (e.g. Small, Med, Large, Family) -->
                  @if (item.sizeOptions && item.sizeOptions.length > 0) {
                    <div class="bg-[#F3EBDD]/60 p-2 rounded-xs border border-[#D9B45B]/30 mb-3">
                      <span class="text-[9px] font-bold uppercase tracking-widest text-neutral-600 block mb-1.5">
                        Multi-Size Pricing (Rs.)
                      </span>
                      <div class="grid grid-cols-2 gap-1.5">
                        @for (opt of item.sizeOptions; track opt.key) {
                          <div class="flex items-center justify-between gap-1 bg-white px-2 py-1 rounded-xs border border-neutral-200 text-xs">
                            <span class="text-[10px] font-semibold text-neutral-600 truncate">{{ opt.label.split(' ')[0] }}:</span>
                            <div class="flex items-center gap-0.5">
                              <span class="text-[10px] text-neutral-400">Rs.</span>
                              <input
                                type="number"
                                [value]="opt.price"
                                (change)="onSizePriceChange(item.id, opt.key, $event)"
                                class="w-14 text-right font-bold text-[#C91824] text-xs bg-transparent border-b border-neutral-300 focus:border-[#C91824] focus:outline-hidden"
                              />
                            </div>
                          </div>
                        }
                      </div>
                    </div>
                  } @else {
                    <!-- Single Price Box -->
                    <div class="flex items-center justify-between mb-3 bg-[#F3EBDD]/40 px-3 py-1.5 rounded-xs border border-neutral-200">
                      <span class="text-xs font-bold uppercase tracking-wider text-neutral-600">Fixed Price:</span>
                      <div class="flex items-center gap-1">
                        <span class="text-xs font-bold text-neutral-500">Rs.</span>
                        <input
                          type="number"
                          [value]="item.price || 0"
                          (change)="onSinglePriceChange(item.id, $event)"
                          class="w-20 text-right font-bold text-base text-[#C91824] bg-white px-2 py-1 rounded-xs border border-neutral-300 focus:border-[#C91824] focus:outline-hidden"
                        />
                      </div>
                    </div>
                  }

                  <!-- Action Buttons Footer -->
                  <div class="flex items-center justify-between gap-2 pt-2">
                    
                    <!-- Direct PNG File Upload button -->
                    <label class="text-[11px] font-bold text-[#C91824] hover:text-[#7F1018] uppercase tracking-wider flex items-center gap-1 cursor-pointer">
                      <mat-icon class="text-[14px]!">upload</mat-icon>
                      <span>Upload PNG</span>
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp,image/jpg"
                        (change)="onDirectImageUpload($event, item.id)"
                        class="hidden"
                      />
                    </label>

                    <div class="flex items-center gap-1">
                      <button
                        type="button"
                        (click)="openEditModal(item)"
                        class="bg-[#292929] hover:bg-[#C91824] text-white px-2.5 py-1.5 rounded-xs text-[11px] font-bold uppercase tracking-wider flex items-center gap-1 transition-colors cursor-pointer"
                      >
                        <mat-icon class="text-[14px]!">edit</mat-icon>
                        <span>Edit</span>
                      </button>

                      <button
                        type="button"
                        (click)="confirmDeleteItem(item)"
                        class="text-neutral-400 hover:text-red-600 p-1.5 rounded-xs transition-colors cursor-pointer"
                        title="Delete Item"
                      >
                        <mat-icon class="text-[18px]!">delete_outline</mat-icon>
                      </button>
                    </div>

                  </div>

                </div>

              </div>
            }
          </div>

        </main>
      }

      <!-- ================= ADD / EDIT ITEM MODAL ================= -->
      @if (isItemModalOpen()) {
        <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs overflow-y-auto">
          <div class="relative w-full max-w-2xl bg-white rounded-sm border-2 border-[#C91824] shadow-2xl overflow-hidden my-8">
            
            <!-- Modal Header -->
            <div class="bg-[#151515] text-white p-5 border-b border-[#F5B51B]/30 flex items-center justify-between">
              <div class="flex items-center gap-2.5">
                <mat-icon class="text-[#F5B51B]">{{ editingItemId() ? 'edit' : 'add_circle' }}</mat-icon>
                <h2 class="text-xl font-bold font-serif uppercase tracking-wider text-[#FFF9EE]">
                  {{ editingItemId() ? 'Edit Menu Item' : 'Add New Menu Item' }}
                </h2>
              </div>
              <button
                type="button"
                (click)="closeItemModal()"
                class="text-neutral-400 hover:text-white cursor-pointer"
              >
                <mat-icon>close</mat-icon>
              </button>
            </div>

            <!-- Modal Form -->
            <form [formGroup]="itemForm" (ngSubmit)="saveItemModal()" class="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
              
              <!-- PNG Picture Upload Zone (Zero Link Required) -->
              <div>
                <span class="block text-xs font-bold uppercase tracking-wider text-[#151515] mb-2">
                  Item Picture (PNG / JPG File Upload — No Link Required)
                </span>
                
                <div class="flex flex-col sm:flex-row items-center gap-4 p-4 bg-[#F3EBDD] border-2 border-dashed border-[#D9B45B] rounded-sm">
                  
                  <!-- Preview Box -->
                  <div class="w-32 h-24 sm:w-36 sm:h-28 rounded-xs overflow-hidden bg-[#151515] border border-neutral-300 shrink-0 relative flex items-center justify-center">
                    @if (previewImageDataUrl()) {
                      <img
                        [src]="previewImageDataUrl()"
                        alt="Uploaded Preview"
                        class="w-full h-full object-cover"
                        referrerpolicy="no-referrer"
                      />
                    } @else {
                      <div class="text-center p-2 text-neutral-400">
                        <mat-icon class="text-3xl text-neutral-500">image</mat-icon>
                        <span class="text-[9px] block">No PNG uploaded</span>
                      </div>
                    }
                  </div>

                  <!-- Upload Controls -->
                  <div class="flex-1 space-y-2 text-center sm:text-left w-full">
                    <p class="text-xs text-neutral-700 font-medium">
                      Select any PNG or JPG photo directly from your phone or computer. It embeds directly without needing any online link!
                    </p>

                    <label class="inline-flex items-center gap-2 bg-[#C91824] hover:bg-[#7F1018] text-white font-bold text-xs uppercase tracking-wider px-4 py-2.5 rounded-xs shadow-xs cursor-pointer transition-colors">
                      <mat-icon class="text-[18px]!">file_upload</mat-icon>
                      <span>Choose PNG Image File</span>
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp,image/jpg"
                        (change)="onModalImageFileSelected($event)"
                        class="hidden"
                      />
                    </label>

                    @if (previewImageDataUrl()) {
                      <button
                        type="button"
                        (click)="previewImageDataUrl.set('')"
                        class="ml-2 text-xs text-red-600 hover:text-red-800 font-semibold cursor-pointer"
                      >
                        Remove Photo
                      </button>
                    }
                  </div>

                </div>
              </div>

              <!-- Names: English & Urdu -->
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label for="item-name" class="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1">
                    Item Name (English) *
                  </label>
                  <input
                    id="item-name"
                    type="text"
                    formControlName="name"
                    placeholder="e.g. Chicken Crust Pizza"
                    class="w-full px-3.5 py-2 bg-white border border-neutral-300 focus:border-[#C91824] rounded-xs text-sm font-medium focus:outline-hidden"
                  />
                </div>

                <div>
                  <label for="item-urdu-name" class="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1">
                    Urdu Name (Optional)
                  </label>
                  <input
                    id="item-urdu-name"
                    type="text"
                    formControlName="urduName"
                    placeholder="e.g. چکن کرسٹ پیزا"
                    class="w-full px-3.5 py-2 bg-white border border-neutral-300 focus:border-[#C91824] rounded-xs text-sm font-urdu font-bold focus:outline-hidden text-right"
                  />
                </div>
              </div>

              <!-- Category Dropdown -->
              <div>
                <label for="item-category" class="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1">
                  Menu Category *
                </label>
                <select
                  id="item-category"
                  formControlName="category"
                  class="w-full px-3.5 py-2.5 bg-white border border-neutral-300 focus:border-[#C91824] rounded-xs text-xs font-bold uppercase tracking-wider focus:outline-hidden cursor-pointer"
                >
                  <option value="premier-pizza">🍕 Premier Pizzas</option>
                  <option value="regular-pizza">🍕 Regular Pizzas</option>
                  <option value="burgers">🍔 Burgers</option>
                  <option value="chicken">🍗 Fried Chicken & Wings</option>
                  <option value="loaded-fries">🍟 Loaded Fries & Starters</option>
                  <option value="platters">🍽️ Platters</option>
                  <option value="rolls-wraps">🌯 Rolls & Wraps</option>
                  <option value="pastas-sandwiches">🍝 Pastas & Sandwiches</option>
                  <option value="ice-cream-shakes">🥤 Ice Cream Shakes</option>
                  <option value="chocolate-shakes">🍫 Chocolate Shakes</option>
                  <option value="fresh-shakes">🥛 Fresh Milk Shakes</option>
                  <option value="fruit-juices">🍹 Fresh Fruit Juices</option>
                  <option value="mocktails">🍸 Mocktails</option>
                  <option value="deals">⭐ Value Deals (1-11)</option>
                  <option value="midnight-deals">🌙 Midnight Deals</option>
                  <option value="sauces">🥣 Extra Sauces</option>
                </select>
              </div>

              <!-- Description & Ingredients -->
              <div>
                <label for="item-description" class="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1">
                  Description & Ingredients
                </label>
                <textarea
                  id="item-description"
                  formControlName="description"
                  rows="2"
                  placeholder="Ingredients list or appetizing description..."
                  class="w-full px-3.5 py-2 bg-white border border-neutral-300 focus:border-[#C91824] rounded-xs text-xs focus:outline-hidden"
                ></textarea>
              </div>

              <!-- Price Setup: Single Price vs Multi-Size -->
              <div class="bg-[#F3EBDD]/60 p-4 rounded-sm border border-[#D9B45B]/40 space-y-3">
                <div class="flex items-center justify-between">
                  <span class="text-xs font-bold uppercase tracking-wider text-[#151515]">
                    Pricing Structure
                  </span>
                  
                  <div class="flex items-center gap-4 text-xs font-semibold">
                    <label class="flex items-center gap-1.5 cursor-pointer">
                      <input
                        type="radio"
                        [checked]="!hasSizeOptions()"
                        (change)="hasSizeOptions.set(false)"
                        name="priceType"
                        class="accent-[#C91824]"
                      />
                      <span>Single Fixed Price</span>
                    </label>
                    <label class="flex items-center gap-1.5 cursor-pointer">
                      <input
                        type="radio"
                        [checked]="hasSizeOptions()"
                        (change)="hasSizeOptions.set(true)"
                        name="priceType"
                        class="accent-[#C91824]"
                      />
                      <span>Multi-Size Pricing (Pizzas, Wings, etc.)</span>
                    </label>
                  </div>
                </div>

                @if (!hasSizeOptions()) {
                  <div class="flex items-center gap-2">
                    <label for="item-price" class="text-xs font-bold text-neutral-700 uppercase">Price (Rs.):</label>
                    <input
                      id="item-price"
                      type="number"
                      formControlName="singlePrice"
                      placeholder="e.g. 550"
                      class="w-36 px-3 py-1.5 bg-white border border-neutral-300 focus:border-[#C91824] rounded-xs text-sm font-bold text-[#C91824] focus:outline-hidden"
                    />
                  </div>
                } @else {
                  <div class="space-y-2 pt-2 border-t border-neutral-300">
                    <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      @for (s of customSizes(); track s.key; let idx = $index) {
                        <div class="bg-white p-2 rounded-xs border border-neutral-200 space-y-1">
                          <span class="text-[10px] font-bold uppercase text-neutral-600 block">{{ s.label }}</span>
                          <div class="flex items-center gap-1">
                            <span class="text-[10px] text-neutral-400">Rs.</span>
                            <input
                              type="number"
                              [value]="s.price"
                              (input)="onCustomSizePriceInput(idx, $event)"
                              class="w-full text-right font-bold text-xs text-[#C91824] border-b border-neutral-300 focus:outline-hidden"
                            />
                          </div>
                        </div>
                      }
                    </div>
                  </div>
                }
              </div>

              <!-- Badges Checkboxes -->
              <div class="flex flex-wrap items-center gap-6 pt-2">
                <label class="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neutral-800 cursor-pointer">
                  <input type="checkbox" formControlName="spicy" class="accent-[#C91824] w-4 h-4" />
                  <span class="text-[#C91824] flex items-center gap-0.5">
                    <mat-icon class="text-[16px]!">whatshot</mat-icon> Spicy Item
                  </span>
                </label>

                <label class="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neutral-800 cursor-pointer">
                  <input type="checkbox" formControlName="popular" class="accent-[#F5B51B] w-4 h-4" />
                  <span class="text-neutral-800 flex items-center gap-0.5">
                    <mat-icon class="text-[16px]! text-[#F5B51B]">star</mat-icon> Popular / Best Seller
                  </span>
                </label>

                <label class="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neutral-800 cursor-pointer">
                  <input type="checkbox" formControlName="isChefSpecial" class="accent-[#151515] w-4 h-4" />
                  <span class="text-neutral-800 flex items-center gap-0.5">
                    <mat-icon class="text-[16px]!">verified</mat-icon> Chef Signature
                  </span>
                </label>
              </div>

              <!-- Modal Footer -->
              <div class="pt-4 border-t border-neutral-200 flex items-center justify-end gap-3">
                <button
                  type="button"
                  (click)="closeItemModal()"
                  class="px-5 py-2.5 bg-neutral-200 hover:bg-neutral-300 text-neutral-800 font-bold text-xs uppercase tracking-wider rounded-xs cursor-pointer transition-colors"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  [disabled]="itemForm.invalid"
                  class="px-6 py-2.5 bg-[#C91824] hover:bg-[#7F1018] disabled:opacity-50 text-white font-bold text-xs uppercase tracking-widest rounded-xs shadow-md transition-all cursor-pointer flex items-center gap-1.5"
                >
                  <mat-icon class="text-[18px]!">save</mat-icon>
                  <span>{{ editingItemId() ? 'Save Changes' : 'Create Menu Item' }}</span>
                </button>
              </div>

            </form>

          </div>
        </div>
      }

    </div>
  `
})
export class CmsAdmin {
  fb = inject(FormBuilder);
  menuService = inject(MenuService);
  cmsAuth = inject(CmsAuthService);
  navService = inject(NavigationService);

  fastFoodCategories = FAST_FOOD_CATEGORIES;
  activeCmsCategory = signal<FastFoodCategoryKey>('all');
  cmsSearchQuery = signal<string>('');
  notificationMessage = signal<string>('');

  // Item Modal State
  isItemModalOpen = signal<boolean>(false);
  editingItemId = signal<string | null>(null);
  previewImageDataUrl = signal<string>('');
  hasSizeOptions = signal<boolean>(false);
  customSizes = signal<{ label: string; key: string; price: number }[]>([
    { label: 'Small (8")', key: 'small', price: 550 },
    { label: 'Medium (10")', key: 'medium', price: 1100 },
    { label: 'Large (13")', key: 'large', price: 1550 },
    { label: 'Family (17")', key: 'family', price: 2300 }
  ]);

  loginForm = this.fb.group({
    username: ['', Validators.required],
    password: ['', Validators.required]
  });

  itemForm = this.fb.group({
    name: ['', Validators.required],
    urduName: [''],
    category: ['premier-pizza', Validators.required],
    description: [''],
    singlePrice: [550],
    spicy: [false],
    popular: [false],
    isChefSpecial: [false]
  });

  filteredCmsItems = computed<MenuItem[]>(() => {
    const items = this.menuService.menuItems();
    const cat = this.activeCmsCategory();
    const query = this.cmsSearchQuery().toLowerCase().trim();

    return items.filter(item => {
      if (cat !== 'all') {
        const itemCat = mapItemToFastFoodCategory(item);
        if (itemCat !== cat) {
          return false;
        }
      }

      if (query) {
        const matchesName = item.name.toLowerCase().includes(query);
        const matchesUrdu = item.urduName?.toLowerCase().includes(query);
        const matchesDesc = item.description?.toLowerCase().includes(query);
        const matchesIng = item.ingredients?.toLowerCase().includes(query);
        const matchesCat = item.category.toLowerCase().includes(query);
        if (!matchesName && !matchesUrdu && !matchesDesc && !matchesIng && !matchesCat) {
          return false;
        }
      }

      return true;
    });
  });

  onLoginSubmit() {
    if (this.loginForm.valid) {
      const { username, password } = this.loginForm.value;
      const success = this.cmsAuth.login(username || '', password || '');
      if (success) {
        this.loginForm.reset();
        this.showToast('Successfully logged into Pizza Chef CMS');
      }
    }
  }

  logout() {
    this.cmsAuth.logout();
    this.showToast('Logged out of CMS');
  }

  onSearchInput(event: Event) {
    const val = (event.target as HTMLInputElement).value;
    this.cmsSearchQuery.set(val);
  }

  onSinglePriceChange(itemId: string, event: Event) {
    const val = parseFloat((event.target as HTMLInputElement).value);
    if (!isNaN(val) && val >= 0) {
      this.menuService.updateSinglePrice(itemId, val);
      this.showToast('Price updated successfully');
    }
  }

  onSizePriceChange(itemId: string, sizeKey: string, event: Event) {
    const val = parseFloat((event.target as HTMLInputElement).value);
    if (!isNaN(val) && val >= 0) {
      this.menuService.updateSizeOptionPrice(itemId, sizeKey, val);
      this.showToast('Size price updated');
    }
  }

  onDirectImageUpload(event: Event, itemId: string) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const file = input.files[0];
      this.processImageFile(file, (dataUrl) => {
        this.menuService.updateItemImage(itemId, dataUrl);
        this.showToast('PNG image updated successfully without any link!');
      });
    }
  }

  onModalImageFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const file = input.files[0];
      this.processImageFile(file, (dataUrl) => {
        this.previewImageDataUrl.set(dataUrl);
      });
    }
  }

  private processImageFile(file: File, callback: (dataUrl: string) => void) {
    const reader = new FileReader();
    reader.onload = (e: ProgressEvent<FileReader>) => {
      const result = e.target?.result as string;
      if (!result) return;

      // Compress slightly through an off-screen canvas to keep storage light and fast
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const maxDim = 800;
        let width = img.width;
        let height = img.height;

        if (width > height && width > maxDim) {
          height = Math.round((height * maxDim) / width);
          width = maxDim;
        } else if (height > maxDim) {
          width = Math.round((width * maxDim) / height);
          height = maxDim;
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          const compressedDataUrl = canvas.toDataURL('image/png', 0.9);
          callback(compressedDataUrl);
        } else {
          callback(result);
        }
      };
      img.src = result;
    };
    reader.readAsDataURL(file);
  }

  openCreateModal() {
    this.editingItemId.set(null);
    this.previewImageDataUrl.set('https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80');
    this.hasSizeOptions.set(false);
    this.itemForm.reset({
      name: '',
      urduName: '',
      category: 'premier-pizza',
      description: '',
      singlePrice: 550,
      spicy: false,
      popular: false,
      isChefSpecial: false
    });
    this.isItemModalOpen.set(true);
  }

  openEditModal(item: MenuItem) {
    this.editingItemId.set(item.id);
    this.previewImageDataUrl.set(item.image);
    
    if (item.sizeOptions && item.sizeOptions.length > 0) {
      this.hasSizeOptions.set(true);
      this.customSizes.set([...item.sizeOptions]);
    } else {
      this.hasSizeOptions.set(false);
    }

    this.itemForm.patchValue({
      name: item.name,
      urduName: item.urduName || '',
      category: item.category,
      description: item.description || item.ingredients || '',
      singlePrice: item.price || 550,
      spicy: !!item.spicy,
      popular: !!item.popular,
      isChefSpecial: item.badge?.includes('Signature') || item.badge?.includes('Special') || false
    });

    this.isItemModalOpen.set(true);
  }

  closeItemModal() {
    this.isItemModalOpen.set(false);
    this.editingItemId.set(null);
  }

  onCustomSizePriceInput(index: number, event: Event) {
    const val = parseFloat((event.target as HTMLInputElement).value);
    if (!isNaN(val)) {
      this.customSizes.update(sizes => {
        const copy = [...sizes];
        copy[index] = { ...copy[index], price: val };
        return copy;
      });
    }
  }

  saveItemModal() {
    if (this.itemForm.invalid) return;

    const formVal = this.itemForm.value;
    const isEdit = !!this.editingItemId();
    const itemId = this.editingItemId() || `item-${Date.now()}`;

    const newItem: MenuItem = {
      id: itemId,
      name: formVal.name || 'Unnamed Dish',
      urduName: formVal.urduName || undefined,
      category: (formVal.category as MenuItem['category']) || 'premier-pizza',
      description: formVal.description || undefined,
      ingredients: formVal.description || undefined,
      image: this.previewImageDataUrl() || 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80',
      spicy: !!formVal.spicy,
      popular: !!formVal.popular,
      badge: formVal.isChefSpecial ? 'Chef Signature' : (formVal.popular ? 'Best Seller' : undefined)
    };

    if (this.hasSizeOptions()) {
      newItem.sizeOptions = this.customSizes();
      newItem.price = this.customSizes()[0]?.price || 550;
    } else {
      newItem.price = formVal.singlePrice || 0;
    }

    this.menuService.saveItem(newItem);
    this.closeItemModal();
    this.showToast(isEdit ? 'Menu item updated successfully' : 'New menu item created');
  }

  confirmDeleteItem(item: MenuItem) {
    if (typeof window !== 'undefined') {
      const ok = window.confirm(`Are you sure you want to delete "${item.name}" from the Pizza Chef menu?`);
      if (ok) {
        this.menuService.deleteItem(item.id);
        this.showToast(`Deleted "${item.name}"`);
      }
    }
  }

  confirmResetDefaults() {
    if (typeof window !== 'undefined') {
      const ok = window.confirm('Reset all menu items, prices, and images back to original factory defaults?');
      if (ok) {
        this.menuService.resetToDefaults();
        this.showToast('Menu reset to factory defaults');
      }
    }
  }

  private showToast(msg: string) {
    this.notificationMessage.set(msg);
    setTimeout(() => {
      this.notificationMessage.set('');
    }, 4000);
  }
}
