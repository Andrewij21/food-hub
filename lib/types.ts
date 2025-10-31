// Product and Menu Types
export interface MenuItem {
  id: number;
  name: string;
  category: string;
  price: number;
  rating: number;
  reviews: number;
  image: string;
  description: string;
  badge?: string;
}

export interface Product extends MenuItem {
  quantity?: number;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

// Order and Checkout Types
export interface CheckoutFormData {
  name: string;
  email: string;
  phone: string;
  address: string;
  notes: string;
}

export interface OrderData extends CheckoutFormData {
  items: CartItem[];
  subtotal: number;
  shippingCost: number;
  total: number;
  orderNumber?: string;
  timestamp?: Date;
}

// Payment Types
export interface PaymentFormData {
  cardNumber: string;
  cardName: string;
  expiryDate: string;
  cvv: string;
}

export interface PaymentResult {
  success: boolean;
  transactionId?: string;
  message?: string;
}

// Delivery Types
export type DeliveryStatus =
  | "preparing"
  | "dispatched"
  | "approaching"
  | "completed";

export interface DeliveryInfo {
  status: DeliveryStatus;
  address: string;
  orderNumber: string;
  estimatedTime: number;
  destination?: {
    latitude: number;
    longitude: number;
  };
}

// Component Props Types
export interface HeaderProps {
  cartCount: number;
  onCartClick: () => void;
}

export interface ShoppingCartProps {
  items: CartItem[];
  onRemove: (productId: number) => void;
  onQuantityChange: (productId: number, quantity: number) => void;
  onCheckout: () => void;
  onClose: () => void;
}

export interface MenuCatalogProps {
  onAddToCart: (product: MenuItem) => void;
}

export interface BestsellersProps {
  onAddToCart: (product: MenuItem) => void;
}

export interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CheckoutFormData) => void;
  items: CartItem[];
}

export interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  total: number;
}

export interface DeliveryModalProps {
  isOpen: boolean;
  onComplete: () => void;
  orderData: OrderData | null;
}

export interface SuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  orderData: OrderData | null;
}

export interface DeliveryAnimationProps {
  status: DeliveryStatus;
}

// State Management Types
export interface CartState {
  items: CartItem[];
  isOpen: boolean;
}

export interface CheckoutState {
  isOpen: boolean;
  formData: CheckoutFormData | null;
  errors: Record<string, string>;
}

export interface PaymentState {
  isOpen: boolean;
  isProcessing: boolean;
  error: string | null;
}

export interface DeliveryState {
  isOpen: boolean;
  status: DeliveryStatus;
  orderData: OrderData | null;
}

export interface SuccessState {
  isOpen: boolean;
  orderData: OrderData | null;
}

export interface AppState {
  cart: CartState;
  checkout: CheckoutState;
  payment: PaymentState;
  delivery: DeliveryState;
  success: SuccessState;
}

// Form Validation Types
export interface ValidationError {
  field: string;
  message: string;
}

export interface ValidationResult {
  isValid: boolean;
  errors: ValidationError[];
}

// Promo Types
export interface Promo {
  id: number;
  title: string;
  description: string;
  code: string;
  discount: string;
  color: string;
  badge?: string;
}

// Hero Section Types
export interface HeroSection {
  title: string;
  description: string;
  ctaText: string;
}

// Footer Link Types
export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterSection {
  title: string;
  links: FooterLink[];
}

// Animation Types
export interface ContainerVariants {
  hidden: { opacity: number };
  visible: {
    opacity: number;
    transition: {
      staggerChildren: number;
      delayChildren: number;
    };
  };
}

export interface ItemVariants {
  hidden: { opacity: number; y?: number; x?: number };
  visible: {
    opacity: number;
    y?: number;
    x?: number;
    transition: { duration: number; delay?: number };
  };
}
