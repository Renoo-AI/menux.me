export type RestaurantStatus = "ACTIVE" | "OFFLINE";

export interface Restaurant {
  id: string;
  slug: string;
  name: string;
  status: RestaurantStatus;
  currency: "TND" | "QAR" | "EUR" | "USD";
  branding?: {
    logoUrl?: string;
    primaryColor?: string;
    accentColor?: string;
  };
  description?: string;
  isOpen?: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface Category {
  id: string;
  name: string;
  order: number;
}

export interface MenuItem {
  id: string;
  restaurantId: string;
  categoryId?: string;
  name: string;
  description?: string;
  price: number;
  category?: string;
  imageUrl?: string;
  available: boolean;
  sortOrder?: number;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type TableStatus =
  | "EMPTY"
  | "NEW_ORDER"
  | "ACTIVE"
  | "AWAITING_PAYMENT"
  | "OFFLINE";

export interface RestaurantTable {
  id: string;
  restaurantId: string;
  name: string;
  status: TableStatus;
  activeOrderId?: string | null;
  qrCodeUrl?: string;
  qrCodePath?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type OrderStatus =
  | "CREATED"
  | "ACCEPTED"
  | "REJECTED"
  | "PAID"
  | "CLOSED"
  | "CANCELLED";

export interface OrderItem {
  itemId: string;
  name: string;
  price: number;
  quantity: number;
  notes?: string;
}

export interface Order {
  id: string;
  restaurantId: string;
  tableId: string;
  tableName: string;
  status: OrderStatus;
  items: OrderItem[];
  subtotal: number;
  totalAmount?: number;
  customerNote?: string;
  rejectReason?: string;
  cancelReason?: string;
  createdAt?: unknown;
  acceptedAt?: unknown;
  paidAt?: unknown;
  closedAt?: unknown;
  updatedAt?: unknown;
}

export type StaffRole = "cashier" | "owner" | "admin";

export interface StaffMember {
  id: string;
  restaurantId: string;
  name: string;
  role: StaffRole;
  pinHash?: string;
  active: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type LogAction =
  | "ORDER_CREATED"
  | "ORDER_ACCEPTED"
  | "ORDER_REJECTED"
  | "ORDER_CANCELLED"
  | "ORDER_PAID"
  | "ORDER_CLOSED"
  | "TABLE_DISABLED"
  | "TABLE_ENABLED"
  | "MENU_ITEM_UPDATED"
  | "STAFF_LOGIN";

export interface ActivityLog {
  id: string;
  restaurantId: string;
  actorId?: string;
  actorName?: string;
  actorRole?: StaffRole | "customer" | "system";
  action: LogAction;
  targetType: "order" | "table" | "menuItem" | "staff" | "restaurant";
  targetId: string;
  before?: unknown;
  after?: unknown;
  reason?: string;
  createdAt?: unknown;
  timestamp?: unknown;
}