import { Injectable, signal, computed } from '@angular/core';
import { CartItem, MenuItem, BRANCH_LOCATIONS, BranchLocation } from '../data/menu.data';

export interface OrderCustomerInfo {
  name: string;
  phone: string;
  address: string;
  nearestLandmark?: string;
  orderType: 'delivery' | 'pickup' | 'dinein';
  paymentMethod: 'cod' | 'easypaisa' | 'jazzcash' | 'card_on_delivery';
  notes?: string;
}

export interface PlacedOrder {
  orderId: string;
  date: string;
  customer: OrderCustomerInfo;
  branch: BranchLocation;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  status: 'Received' | 'In Kitchen' | 'Baking' | 'Out for Delivery' | 'Delivered';
  estimatedMinutes: number;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private readonly CART_STORAGE_KEY = 'pizza_chef_cart_v1';
  private readonly ORDERS_STORAGE_KEY = 'pizza_chef_orders_v1';
  private readonly BRANCH_STORAGE_KEY = 'pizza_chef_selected_branch';

  // Signals
  items = signal<CartItem[]>(this.loadCartFromStorage());
  isDrawerOpen = signal<boolean>(false);
  selectedBranchId = signal<string>(this.loadBranchFromStorage());
  lastPlacedOrder = signal<PlacedOrder | null>(null);
  isReceiptModalOpen = signal<boolean>(false);

  // Computed values
  selectedBranch = computed<BranchLocation>(() => {
    const id = this.selectedBranchId();
    return BRANCH_LOCATIONS.find(b => b.id === id) || BRANCH_LOCATIONS[0];
  });

  totalItemsCount = computed(() => {
    return this.items().reduce((total, item) => total + item.quantity, 0);
  });

  subtotal = computed(() => {
    return this.items().reduce((total, item) => total + (item.unitPrice * item.quantity), 0);
  });

  deliveryFee = computed(() => {
    // Delivery fee is Rs. 100 or free above Rs. 2500
    const currentSubtotal = this.subtotal();
    if (currentSubtotal === 0) return 0;
    return currentSubtotal >= 2500 ? 0 : 100;
  });

  grandTotal = computed(() => {
    return this.subtotal() + this.deliveryFee();
  });

  private loadCartFromStorage(): CartItem[] {
    if (typeof window === 'undefined') return [];
    try {
      const saved = localStorage.getItem(this.CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  }

  private loadBranchFromStorage(): string {
    if (typeof window === 'undefined') return 'kharian';
    try {
      const saved = localStorage.getItem(this.BRANCH_STORAGE_KEY);
      return saved || 'kharian';
    } catch {
      return 'kharian';
    }
  }

  private saveCartToStorage(items: CartItem[]): void {
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(this.CART_STORAGE_KEY, JSON.stringify(items));
      } catch {
        // storage fallback
      }
    }
  }

  setBranch(branchId: string) {
    this.selectedBranchId.set(branchId);
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(this.BRANCH_STORAGE_KEY, branchId);
      } catch {
        // fallback
      }
    }
  }

  toggleDrawer() {
    this.isDrawerOpen.update(open => !open);
  }

  openDrawer() {
    this.isDrawerOpen.set(true);
  }

  closeDrawer() {
    this.isDrawerOpen.set(false);
  }

  addItem(
    item: MenuItem,
    options?: {
      sizeKey?: string;
      sizeLabel?: string;
      sizePrice?: number;
      crustOption?: string;
      crustPrice?: number;
      extraToppingsPrice?: number;
      extraCheesePrice?: number;
      addonsList?: string[];
      quantity?: number;
      specialInstructions?: string;
    }
  ) {
    const qty = options?.quantity || 1;
    let basePrice = item.price || 0;
    let sizeLabel = '';
    let sizeKey = '';

    if (options?.sizePrice) {
      basePrice = options.sizePrice;
      sizeLabel = options.sizeLabel || '';
      sizeKey = options.sizeKey || '';
    } else if (item.sizeOptions && item.sizeOptions.length > 0) {
      basePrice = item.sizeOptions[0].price;
      sizeLabel = item.sizeOptions[0].label;
      sizeKey = item.sizeOptions[0].key;
    }

    const crustPrice = options?.crustPrice || 0;
    const extraToppingsPrice = options?.extraToppingsPrice || 0;
    const extraCheesePrice = options?.extraCheesePrice || 0;
    const addonsList = options?.addonsList || [];
    const unitPrice = basePrice + crustPrice + extraToppingsPrice + extraCheesePrice;

    // Generate unique composite key
    const cartId = `${item.id}-${sizeKey}-${options?.crustOption || 'standard'}-${addonsList.sort().join(',')}`;

    this.items.update(currentItems => {
      const existingIndex = currentItems.findIndex(i => i.cartId === cartId);
      let updated: CartItem[];

      if (existingIndex > -1) {
        updated = currentItems.map((ci, idx) => {
          if (idx === existingIndex) {
            return { ...ci, quantity: ci.quantity + qty };
          }
          return ci;
        });
      } else {
        const newItem: CartItem = {
          cartId,
          itemId: item.id,
          name: item.name,
          urduName: item.urduName,
          image: item.image,
          category: item.category,
          selectedSize: sizeKey,
          selectedSizeLabel: sizeLabel,
          basePrice,
          crustOption: options?.crustOption,
          crustPrice,
          extraToppingsPrice,
          extraCheesePrice,
          addonsList,
          unitPrice,
          quantity: qty,
          specialInstructions: options?.specialInstructions
        };
        updated = [...currentItems, newItem];
      }

      this.saveCartToStorage(updated);
      return updated;
    });

    this.openDrawer();
  }

  updateQuantity(cartId: string, delta: number) {
    this.items.update(currentItems => {
      const updated = currentItems
        .map(item => {
          if (item.cartId === cartId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter((item): item is CartItem => item !== null);

      this.saveCartToStorage(updated);
      return updated;
    });
  }

  removeItem(cartId: string) {
    this.items.update(currentItems => {
      const updated = currentItems.filter(item => item.cartId !== cartId);
      this.saveCartToStorage(updated);
      return updated;
    });
  }

  clearCart() {
    this.items.set([]);
    this.saveCartToStorage([]);
  }

  placeOrder(customer: OrderCustomerInfo): PlacedOrder {
    const branch = this.selectedBranch();
    const orderId = `PC-${Date.now().toString().slice(-6)}`;
    const subtotalVal = this.subtotal();
    const deliveryVal = customer.orderType === 'pickup' || customer.orderType === 'dinein' ? 0 : this.deliveryFee();
    const totalVal = subtotalVal + deliveryVal;

    const newOrder: PlacedOrder = {
      orderId,
      date: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ', ' + new Date().toLocaleDateString(),
      customer,
      branch,
      items: [...this.items()],
      subtotal: subtotalVal,
      deliveryFee: deliveryVal,
      total: totalVal,
      status: 'Received',
      estimatedMinutes: customer.orderType === 'pickup' ? 20 : 35
    };

    this.lastPlacedOrder.set(newOrder);
    this.isReceiptModalOpen.set(true);
    this.clearCart();
    this.closeDrawer();

    return newOrder;
  }

  generateWhatsAppMessage(order: PlacedOrder): string {
    const branch = order.branch;
    let text = `🍕 *PIZZA CHEF ORDER* #${order.orderId}\n`;
    text += `📍 *Branch:* ${branch.name}\n`;
    text += `🏷️ *Order Type:* ${order.customer.orderType.toUpperCase()}\n\n`;

    text += `👤 *Customer Name:* ${order.customer.name}\n`;
    text += `📞 *Phone:* ${order.customer.phone}\n`;
    if (order.customer.orderType === 'delivery') {
      text += `🏠 *Address:* ${order.customer.address}\n`;
      if (order.customer.nearestLandmark) {
        text += `📌 *Landmark:* ${order.customer.nearestLandmark}\n`;
      }
    }
    text += `💳 *Payment Method:* ${order.customer.paymentMethod.toUpperCase()}\n\n`;

    text += `📋 *ORDER ITEMS:*\n`;
    order.items.forEach((item, index) => {
      text += `${index + 1}. *${item.name}* x ${item.quantity} = Rs. ${item.unitPrice * item.quantity}\n`;
      if (item.selectedSizeLabel) {
        text += `   - Size: ${item.selectedSizeLabel}\n`;
      }
      if (item.crustOption) {
        text += `   - Crust: ${item.crustOption}\n`;
      }
      if (item.addonsList && item.addonsList.length > 0) {
        text += `   - Extras: ${item.addonsList.join(', ')}\n`;
      }
    });

    text += `\n💵 *Subtotal:* Rs. ${order.subtotal}\n`;
    if (order.deliveryFee > 0) {
      text += `🛵 *Delivery Fee:* Rs. ${order.deliveryFee}\n`;
    } else {
      text += `🛵 *Delivery Fee:* FREE\n`;
    }
    text += `🔥 *TOTAL AMOUNT:* Rs. ${order.total}\n\n`;

    if (order.customer.notes) {
      text += `📝 *Notes:* ${order.customer.notes}\n\n`;
    }

    text += `✨ _Sent via Pizza Chef Official Website — Every Bite Yummy!_`;
    return encodeURIComponent(text);
  }

  openWhatsAppForOrder(order: PlacedOrder) {
    const message = this.generateWhatsAppMessage(order);
    const whatsappNum = order.branch.whatsapp;
    const url = `https://wa.me/${whatsappNum}?text=${message}`;
    if (typeof window !== 'undefined') {
      window.open(url, '_blank');
    }
  }

  closeReceiptModal() {
    this.isReceiptModalOpen.set(false);
  }
}
