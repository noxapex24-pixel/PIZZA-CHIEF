import { Injectable, inject, signal } from '@angular/core';
import { FastFoodCategoryKey, MenuItem } from '../data/menu.data';
import { CmsAuthService } from './cms-auth.service';

@Injectable({
  providedIn: 'root'
})
export class NavigationService {
  cmsAuth = inject(CmsAuthService);

  currentView = signal<'home' | 'menu' | 'cms'>('home');
  activeCategory = signal<FastFoodCategoryKey>('burgers');
  activeSubFilter = signal<string>('all');
  searchQuery = signal<string>('');
  showSpicyOnly = signal<boolean>(false);
  showVegOnly = signal<boolean>(false);

  // Pizza Customizer state
  isCustomizerOpen = signal<boolean>(false);
  pizzaToCustomize = signal<MenuItem | null>(null);

  goToHome(targetSectionId?: string) {
    this.currentView.set('home');
    if (typeof window !== 'undefined') {
      if (targetSectionId) {
        setTimeout(() => {
          const el = document.getElementById(targetSectionId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }, 80);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  }

  openMenu(category?: FastFoodCategoryKey, subFilter?: string, query?: string) {
    this.currentView.set('menu');
    if (category) {
      this.activeCategory.set(category);
    }
    if (subFilter !== undefined) {
      this.activeSubFilter.set(subFilter);
    }
    if (query !== undefined) {
      this.searchQuery.set(query);
    }

    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  openCategory(category: FastFoodCategoryKey) {
    this.openMenu(category, 'all');
  }

  openCms() {
    this.currentView.set('cms');
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  openCustomizer(pizza: MenuItem) {
    this.pizzaToCustomize.set(pizza);
    this.isCustomizerOpen.set(true);
  }

  closeCustomizer() {
    this.isCustomizerOpen.set(false);
    this.pizzaToCustomize.set(null);
  }
}
