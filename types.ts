
export enum AppState {
  IDLE = 'IDLE',
  MEMBER_SCAN_PROMPT = 'MEMBER_SCAN_PROMPT',
  MEMBER_IDENTIFIED = 'MEMBER_IDENTIFIED',
  ITEM_SCAN_PROMPT = 'ITEM_SCAN_PROMPT',
  ITEM_SCANNED = 'ITEM_SCANNED',
  ITEM_AVAILABLE = 'ITEM_AVAILABLE',
  RETURN_DATE_SELECT = 'RETURN_DATE_SELECT',
  CHECKOUT_CONFIRM = 'CHECKOUT_CONFIRM',
  CHECKOUT_SUCCESS = 'CHECKOUT_SUCCESS',
  RETURN_PROMPT = 'RETURN_PROMPT',
  RETURN_ITEM_SCAN = 'RETURN_ITEM_SCAN',
  RETURN_SUCCESS = 'RETURN_SUCCESS',
  // Admin States
  ADMIN_LOGIN = 'ADMIN_LOGIN',
  ADMIN_DASHBOARD = 'ADMIN_DASHBOARD',
  ADMIN_ADD_ITEM = 'ADMIN_ADD_ITEM',
  ADMIN_EDIT_ITEM = 'ADMIN_EDIT_ITEM'
}

export type AdminTab = 'inventory' | 'add' | 'checkouts';

export interface Member {
  id: string;
  name: string;
  email: string;
  phone: string;
  year?: string;
  avatar?: string;
}

export interface GearItem {
  id: string;
  name: string;
  description: string;
  location: string;
  category: string;
  imageUrl: string;
  status: 'available' | 'checked_out';
  quantity: number;
}

export interface CheckoutRecord {
  id: string;
  memberId: string;
  memberName: string;
  itemId: string;
  itemName: string;
  checkoutDate: string;
  returnDate: string;
}

export interface UIState {
  currentState: AppState;
  currentMember: Member | null;
  currentItem: GearItem | null;
  editingItem: GearItem | null;
  returnDate: string;
  inventory: GearItem[];
  checkouts: CheckoutRecord[];
  activeAdminTab: AdminTab;
}

export type AppAction =
  | { type: 'START_MEMBER_SCAN' }
  | { type: 'FINISH_MEMBER_SCAN'; member: Member }
  | { type: 'IDENTIFY_MEMBER'; hasActiveCheckout: boolean }
  | { type: 'START_ITEM_SCAN' }
  | { type: 'FINISH_ITEM_SCAN'; item: GearItem }
  | { type: 'ITEM_READY' }
  | { type: 'SET_RETURN_DATE'; date: string }
  | { type: 'CONFIRM_CHECKOUT' }
  | { type: 'COMPLETE_CHECKOUT' }
  | { type: 'START_RETURN_SCAN' }
  | { type: 'FINISH_RETURN_SCAN' }
  | { type: 'RESET_TO_IDLE' }
  | { type: 'GO_BACK' }
  | { type: 'ADMIN_GOTO_LOGIN' }
  | { type: 'ADMIN_LOGIN_SUCCESS' }
  | { type: 'ADMIN_SET_TAB'; tab: AdminTab }
  | { type: 'ADMIN_START_EDIT'; item: GearItem }
  | { type: 'ADMIN_SAVE_ITEM'; item: GearItem }
  | { type: 'ADMIN_DELETE_ITEM'; itemId: string }
  | { type: 'ADMIN_MARK_RETURNED'; checkoutId: string };
