import { Injectable, signal, computed } from '@angular/core';
import { MenuItem, PIZZA_CHEF_MENU, FastFoodCategoryKey, mapItemToFastFoodCategory } from '../data/menu.data';

const LOCAL_STORAGE_MENU_KEY = 'pizza_chef_custom_menu_v1';
const LOCAL_STORAGE_LAST_UPDATED = 'pizza_chef_menu_last_updated';

@Injectable({
  providedIn: 'root'
})
export class MenuService {
  private _menuItems = signal<MenuItem[]>(this.loadInitialMenu());
  lastUpdated = signal<string>(this.loadLastUpdated());

  menuItems = this._menuItems.asReadonly();

  totalItemsCount = computed(() => this._menuItems().length);

  private loadInitialMenu(): MenuItem[] {
    if (typeof window !== 'undefined') {
      try {
        const stored = localStorage.getItem(LOCAL_STORAGE_MENU_KEY);
        if (stored) {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed) && parsed.length > 0) {
            return parsed;
          }
        }
      } catch (e) {
        console.warn('Failed to load menu from localStorage, using default menu', e);
      }
    }
    return [...PIZZA_CHEF_MENU];
  }

  private loadLastUpdated(): string {
    if (typeof window !== 'undefined') {
      try {
        return localStorage.getItem(LOCAL_STORAGE_LAST_UPDATED) || 'Original Catalog';
      } catch {
        return 'Original Catalog';
      }
    }
    return 'Original Catalog';
  }

  private persistMenu(items: MenuItem[]) {
    this._menuItems.set(items);
    const nowStr = new Date().toLocaleString();
    this.lastUpdated.set(nowStr);

    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(LOCAL_STORAGE_MENU_KEY, JSON.stringify(items));
        localStorage.setItem(LOCAL_STORAGE_LAST_UPDATED, nowStr);
      } catch (e) {
        console.error('Error persisting menu to localStorage', e);
      }
    }
  }

  getItems(): MenuItem[] {
    return this._menuItems();
  }

  getItemById(id: string): MenuItem | undefined {
    return this._menuItems().find(item => item.id === id);
  }

  saveItem(item: MenuItem): void {
    const current = this._menuItems();
    const index = current.findIndex(m => m.id === item.id);

    if (index >= 0) {
      // Update existing item
      const updated = [...current];
      updated[index] = { ...item };
      this.persistMenu(updated);
    } else {
      // Add new item
      const newItem = {
        ...item,
        id: item.id || `item-${Date.now()}`
      };
      this.persistMenu([newItem, ...current]);
    }
  }

  updateSinglePrice(itemId: string, newPrice: number): void {
    const current = this._menuItems();
    const updated = current.map(item => {
      if (item.id === itemId) {
        return { ...item, price: newPrice };
      }
      return item;
    });
    this.persistMenu(updated);
  }

  updateSizeOptionPrice(itemId: string, sizeKey: string, newPrice: number): void {
    const current = this._menuItems();
    const updated = current.map(item => {
      if (item.id === itemId && item.sizeOptions) {
        const newOptions = item.sizeOptions.map(opt => {
          if (opt.key === sizeKey) {
            return { ...opt, price: newPrice };
          }
          return opt;
        });
        return {
          ...item,
          sizeOptions: newOptions,
          price: newOptions[0]?.price || item.price
        };
      }
      return item;
    });
    this.persistMenu(updated);
  }

  updateItemImage(itemId: string, newImageDataUrl: string): void {
    const current = this._menuItems();
    const updated = current.map(item => {
      if (item.id === itemId) {
        return { ...item, image: newImageDataUrl };
      }
      return item;
    });
    this.persistMenu(updated);
  }

  deleteItem(itemId: string): void {
    const current = this._menuItems();
    const filtered = current.filter(item => item.id !== itemId);
    this.persistMenu(filtered);
  }

  resetToDefaults(): void {
    this.persistMenu([...PIZZA_CHEF_MENU]);
  }

  exportMenuJson(): string {
    return JSON.stringify(this._menuItems(), null, 2);
  }

  importMenuJson(jsonStr: string): boolean {
    try {
      const parsed = JSON.parse(jsonStr);
      if (Array.isArray(parsed) && parsed.length > 0) {
        this.persistMenu(parsed);
        return true;
      }
    } catch (e) {
      console.error('Failed to parse imported JSON', e);
    }
    return false;
  }

  getItemsByFastFoodCategory(catKey: FastFoodCategoryKey): MenuItem[] {
    const all = this._menuItems();
    if (catKey === 'all') {
      return all;
    }
    return all.filter(item => mapItemToFastFoodCategory(item) === catKey);
  }
}
