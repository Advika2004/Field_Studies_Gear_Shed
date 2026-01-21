
import React, { useReducer, useEffect, useCallback } from 'react';
import { AppState } from './types';
import { appReducer, initialState } from './reducer';
import { MEMBERS } from './constants';
import { 
  IdleScreen, 
  MemberScanPrompt, 
  MemberIdentified, 
  ItemScanPrompt, 
  ItemScanned,
  ReturnDateSelect,
  CheckoutConfirm,
  CheckoutSuccess,
  ReturnPrompt,
  ReturnItemScan,
  ReturnSuccess,
  AdminLogin,
  AdminDashboard,
  AdminInventoryView,
  AdminCheckoutsView,
  AdminItemForm
} from './states/Screens';
import { ScreenLayout } from './components/Shared';

const App: React.FC = () => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Transitions for scanning and success states
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;

    if (state.currentState === AppState.MEMBER_SCAN_PROMPT) {
      timer = setTimeout(() => {
        const member = MEMBERS[Math.floor(Math.random() * MEMBERS.length)];
        console.log(`Scanned Member: ${member.name}`);
        dispatch({ type: 'FINISH_MEMBER_SCAN', member });
      }, 1500);
    }

    if (state.currentState === AppState.MEMBER_IDENTIFIED) {
      timer = setTimeout(() => {
        const hasCheckout = state.checkouts.some(co => co.memberId === state.currentMember?.id);
        dispatch({ type: 'IDENTIFY_MEMBER', hasActiveCheckout: hasCheckout });
      }, 2500); // 2.5s for greeting transition
    }

    if (state.currentState === AppState.ITEM_SCANNED) {
      timer = setTimeout(() => {
        dispatch({ type: 'ITEM_READY' });
      }, 1200);
    }

    if (state.currentState === AppState.CHECKOUT_SUCCESS || state.currentState === AppState.RETURN_SUCCESS) {
      timer = setTimeout(() => {
        dispatch({ type: 'RESET_TO_IDLE' });
      }, 4000); // Slightly longer for celebration
    }

    return () => clearTimeout(timer);
  }, [state.currentState, state.currentMember, state.checkouts]);

  const handleItemScan = useCallback(() => {
    const availableItems = state.inventory.filter(i => i.status === 'available');
    if (availableItems.length === 0) {
      alert("No gear currently available for checkout!");
      dispatch({ type: 'RESET_TO_IDLE' });
      return;
    }
    const item = availableItems[Math.floor(Math.random() * availableItems.length)];
    dispatch({ type: 'FINISH_ITEM_SCAN', item });
  }, [state.inventory]);

  const handleReturnScan = useCallback(() => {
    dispatch({ type: 'FINISH_RETURN_SCAN' });
  }, []);

  const generateNextTagId = () => {
    const count = state.inventory.length;
    return `TAG-${String(count + 1).padStart(3, '0')}`;
  };

  const renderCurrentState = () => {
    switch (state.currentState) {
      case AppState.IDLE:
        return <IdleScreen 
          onScan={() => dispatch({ type: 'START_MEMBER_SCAN' })} 
          onAdmin={() => dispatch({ type: 'ADMIN_GOTO_LOGIN' })}
          itemCount={state.inventory.filter(i => i.status === 'available').length}
        />;
      
      case AppState.MEMBER_SCAN_PROMPT:
        return <MemberScanPrompt />;
      
      case AppState.MEMBER_IDENTIFIED:
        return <MemberIdentified member={state.currentMember!} />;
      
      case AppState.ITEM_SCAN_PROMPT:
        return <ItemScanPrompt 
          member={state.currentMember!}
          onScan={handleItemScan} 
          onBack={() => dispatch({ type: 'GO_BACK' })} 
        />;
      
      case AppState.ITEM_SCANNED:
        return <ItemScanned />;
      
      case AppState.RETURN_DATE_SELECT:
        return <ReturnDateSelect 
          item={state.currentItem!} 
          onConfirm={(date) => dispatch({ type: 'SET_RETURN_DATE', date })}
          onBack={() => dispatch({ type: 'GO_BACK' })}
        />;
      
      case AppState.CHECKOUT_CONFIRM:
        return <CheckoutConfirm 
          member={state.currentMember!}
          item={state.currentItem!}
          date={state.returnDate}
          onComplete={() => dispatch({ type: 'COMPLETE_CHECKOUT' })}
          onBack={() => dispatch({ type: 'GO_BACK' })}
        />;
      
      case AppState.CHECKOUT_SUCCESS:
        return <CheckoutSuccess member={state.currentMember!} item={state.currentItem!} date={state.returnDate} />;
      
      case AppState.RETURN_PROMPT:
        const activeCheckout = state.checkouts.find(co => co.memberId === state.currentMember?.id);
        return <ReturnPrompt 
          member={state.currentMember!}
          itemName={activeCheckout?.itemName || 'Gear Item'}
          onReturn={() => dispatch({ type: 'START_RETURN_SCAN' })}
          onNew={() => dispatch({ type: 'START_ITEM_SCAN' })}
          onCancel={() => dispatch({ type: 'RESET_TO_IDLE' })}
        />;
      
      case AppState.RETURN_ITEM_SCAN:
        return <ReturnItemScan 
          onScan={handleReturnScan}
          onBack={() => dispatch({ type: 'GO_BACK' })}
        />;
      
      case AppState.RETURN_SUCCESS:
        const coToReturn = state.checkouts.find(co => co.memberId === state.currentMember?.id);
        const itemReturned = state.inventory.find(i => i.id === coToReturn?.itemId);
        return <ReturnSuccess item={itemReturned || null} />;

      case AppState.ADMIN_LOGIN:
        return <AdminLogin 
          onLogin={() => dispatch({ type: 'ADMIN_LOGIN_SUCCESS' })}
          onCancel={() => dispatch({ type: 'GO_BACK' })}
        />;

      case AppState.ADMIN_DASHBOARD:
        return (
          <AdminDashboard 
            activeTab={state.activeAdminTab}
            onSetTab={(tab) => dispatch({ type: 'ADMIN_SET_TAB', tab })}
            onLogout={() => dispatch({ type: 'RESET_TO_IDLE' })}
          >
            {state.activeAdminTab === 'inventory' && (
              <AdminInventoryView 
                inventory={state.inventory} 
                checkouts={state.checkouts}
                onEdit={(item) => dispatch({ type: 'ADMIN_START_EDIT', item })}
              />
            )}
            {state.activeAdminTab === 'add' && (
              <AdminItemForm 
                nextId={generateNextTagId()}
                onSave={(item) => dispatch({ type: 'ADMIN_SAVE_ITEM', item })}
              />
            )}
            {state.activeAdminTab === 'checkouts' && (
              <AdminCheckoutsView 
                checkouts={state.checkouts}
                onMarkReturned={(id) => dispatch({ type: 'ADMIN_MARK_RETURNED', checkoutId: id })}
              />
            )}
          </AdminDashboard>
        );

      case AppState.ADMIN_EDIT_ITEM:
        return (
          <ScreenLayout isAdmin title="EDIT RECORD" showBack onBack={() => dispatch({ type: 'GO_BACK' })}>
            <AdminItemForm 
              initialData={state.editingItem}
              nextId={state.editingItem?.id || ''}
              onSave={(item) => dispatch({ type: 'ADMIN_SAVE_ITEM', item })}
              onDelete={(id) => dispatch({ type: 'ADMIN_DELETE_ITEM', itemId: id })}
            />
          </ScreenLayout>
        );

      default:
        return <IdleScreen 
          onScan={() => dispatch({ type: 'START_MEMBER_SCAN' })} 
          onAdmin={() => dispatch({ type: 'ADMIN_GOTO_LOGIN' })}
          itemCount={state.inventory.filter(i => i.status === 'available').length}
        />;
    }
  };

  return (
    <div className="w-full h-full min-h-screen bg-cream selection:bg-sage selection:text-cream">
      {renderCurrentState()}
    </div>
  );
};

export default App;
