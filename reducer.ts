
import { UIState, AppAction, AppState } from './types';
import { INITIAL_GEAR_ITEMS, INITIAL_CHECKOUTS } from './constants';

export const initialState: UIState = {
  currentState: AppState.IDLE,
  currentMember: null,
  currentItem: null,
  editingItem: null,
  returnDate: '',
  inventory: INITIAL_GEAR_ITEMS,
  checkouts: INITIAL_CHECKOUTS,
  activeAdminTab: 'inventory'
};

export function appReducer(state: UIState, action: AppAction): UIState {
  console.log(`Transitioning: [${state.currentState}] -> Action: [${action.type}]`);

  switch (action.type) {
    case 'START_MEMBER_SCAN':
      return { ...state, currentState: AppState.MEMBER_SCAN_PROMPT };

    case 'FINISH_MEMBER_SCAN':
      return { 
        ...state, 
        currentState: AppState.MEMBER_IDENTIFIED, 
        currentMember: action.member 
      };

    case 'IDENTIFY_MEMBER':
      return { 
        ...state, 
        currentState: action.hasActiveCheckout ? AppState.RETURN_PROMPT : AppState.ITEM_SCAN_PROMPT 
      };

    case 'START_ITEM_SCAN':
      return { ...state, currentState: AppState.ITEM_SCAN_PROMPT };

    case 'FINISH_ITEM_SCAN':
      return { 
        ...state, 
        currentState: AppState.ITEM_SCANNED, 
        currentItem: action.item 
      };

    case 'ITEM_READY':
      return { ...state, currentState: AppState.RETURN_DATE_SELECT };

    case 'SET_RETURN_DATE':
      return { ...state, returnDate: action.date, currentState: AppState.CHECKOUT_CONFIRM };

    case 'COMPLETE_CHECKOUT':
      const newCheckout: any = {
        id: `CO-${Date.now()}`,
        memberId: state.currentMember?.id,
        memberName: state.currentMember?.name,
        itemId: state.currentItem?.id,
        itemName: state.currentItem?.name,
        checkoutDate: new Date().toISOString().split('T')[0],
        returnDate: state.returnDate
      };
      
      return { 
        ...state, 
        currentState: AppState.CHECKOUT_SUCCESS,
        checkouts: [...state.checkouts, newCheckout],
        inventory: state.inventory.map(item => 
          item.id === state.currentItem?.id ? { ...item, status: 'checked_out' } : item
        )
      };

    case 'START_RETURN_SCAN':
      return { ...state, currentState: AppState.RETURN_ITEM_SCAN };

    case 'FINISH_RETURN_SCAN':
      const activeCheckout = state.checkouts.find(co => co.memberId === state.currentMember?.id);
      return { 
        ...state, 
        currentState: AppState.RETURN_SUCCESS,
        checkouts: state.checkouts.filter(co => co.id !== activeCheckout?.id),
        inventory: state.inventory.map(item => 
          item.id === activeCheckout?.itemId ? { ...item, status: 'available' } : item
        )
      };

    case 'RESET_TO_IDLE':
      return {
        ...initialState,
        inventory: state.inventory,
        checkouts: state.checkouts
      };

    case 'GO_BACK':
      if (state.currentState === AppState.CHECKOUT_CONFIRM) {
        return { ...state, currentState: AppState.RETURN_DATE_SELECT };
      }
      if (state.currentState === AppState.RETURN_DATE_SELECT) {
        return { ...state, currentState: AppState.ITEM_SCAN_PROMPT };
      }
      if (state.currentState === AppState.ADMIN_LOGIN) {
        return { ...state, currentState: AppState.IDLE };
      }
      if (state.currentState === AppState.ADMIN_ADD_ITEM || state.currentState === AppState.ADMIN_EDIT_ITEM) {
        return { ...state, currentState: AppState.ADMIN_DASHBOARD };
      }
      return { ...state, currentState: AppState.IDLE };

    case 'ADMIN_GOTO_LOGIN':
      return { ...state, currentState: AppState.ADMIN_LOGIN };

    case 'ADMIN_LOGIN_SUCCESS':
      return { ...state, currentState: AppState.ADMIN_DASHBOARD };

    case 'ADMIN_SET_TAB':
      return { ...state, activeAdminTab: action.tab };

    case 'ADMIN_START_EDIT':
      return { ...state, currentState: AppState.ADMIN_EDIT_ITEM, editingItem: action.item };

    case 'ADMIN_SAVE_ITEM':
      const exists = state.inventory.find(i => i.id === action.item.id);
      return {
        ...state,
        inventory: exists 
          ? state.inventory.map(i => i.id === action.item.id ? action.item : i)
          : [...state.inventory, action.item],
        currentState: AppState.ADMIN_DASHBOARD
      };

    case 'ADMIN_DELETE_ITEM':
      return {
        ...state,
        inventory: state.inventory.filter(i => i.id !== action.itemId),
        currentState: AppState.ADMIN_DASHBOARD
      };

    case 'ADMIN_MARK_RETURNED':
      const coToReturn = state.checkouts.find(co => co.id === action.checkoutId);
      return {
        ...state,
        checkouts: state.checkouts.filter(co => co.id !== action.checkoutId),
        inventory: state.inventory.map(item => 
          item.id === coToReturn?.itemId ? { ...item, status: 'available' } : item
        )
      };

    default:
      return state;
  }
}
