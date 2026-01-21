
import React, { useState } from 'react';
import { Member, GearItem, CheckoutRecord, AdminTab } from '../types';
import { Button, Spinner, ScreenLayout, Checkmark, Input, Select, Badge } from '../components/Shared';
import { CATEGORIES, HERO_IMAGES } from '../constants';

/** IDLE SCREEN **/
export const IdleScreen: React.FC<{ onScan: () => void, onAdmin: () => void, itemCount: number }> = ({ onScan, onAdmin, itemCount }) => (
  <div className="fixed inset-0 flex bg-cream animate-fade-in">
    {/* Left Side: Photography */}
    <div className="w-3/5 relative hidden lg:block overflow-hidden">
      <img src={HERO_IMAGES.welcome} className="absolute inset-0 w-full h-full object-cover" alt="Outdoor forest" />
      <div className="absolute inset-0 hero-overlay" />
      <div className="absolute top-12 left-12">
         <h2 className="text-cream text-2xl font-serif tracking-widest uppercase">Field Studies</h2>
      </div>
    </div>
    
    {/* Right Side: Welcome Content */}
    <div className="flex-1 flex flex-col items-center justify-center p-12 text-center">
      <h1 className="text-[64px] font-serif leading-[1.1] mb-8 animate-slide-up text-forest" style={{ animationDelay: '200ms' }}>
        Field Studies<br />Gear Shed
      </h1>
      <p className="text-xl text-sage font-light mb-12 max-w-md animate-slide-up" style={{ animationDelay: '300ms' }}>
        the best gear for the best members of the best club
      </p>
      
      <div className="animate-slide-up" style={{ animationDelay: '400ms' }}>
        <Button variant="hero" onClick={onScan}>
          scan your member barcode below
        </Button>
      </div>

      <div className="mt-16 text-sage/60 font-medium uppercase tracking-widest text-xs animate-slide-up" style={{ animationDelay: '500ms' }}>
        {itemCount} items available today
      </div>

      <button 
        onClick={onAdmin}
        className="fixed bottom-8 right-8 text-sage/40 hover:text-forest text-[10px] font-bold uppercase tracking-widest transition-colors"
      >
        Administrator
      </button>
    </div>
  </div>
);

/** MEMBER SCAN PROMPT **/
export const MemberScanPrompt: React.FC = () => (
  <ScreenLayout className="justify-center">
    <Spinner />
    <p className="text-sage mt-4 font-sans tracking-widest uppercase text-sm">One moment</p>
    <h2 className="text-4xl font-serif text-forest mt-8">Reading your membership...</h2>
  </ScreenLayout>
);

/** MEMBER IDENTIFIED **/
export const MemberIdentified: React.FC<{ member: Member }> = ({ member }) => (
  <div className="fixed inset-0 flex bg-cream animate-fade-in">
    <div className="w-1/3 p-16 flex flex-col justify-center border-r border-sage/10">
      <div className="mb-12">
        <img src={member.avatar} className="w-32 h-32 rounded-full object-cover shadow-xl mb-8" />
        <p className="text-sage font-sans uppercase tracking-[0.2em] text-xs mb-2">Authenticated Member</p>
        <h2 className="text-5xl font-serif text-forest mb-4">Hello,<br />{member.name.split(' ')[0]}</h2>
      </div>
      <div className="space-y-4 text-sage">
        <div className="flex items-center gap-3">
          <i className="far fa-envelope text-xs opacity-50"></i>
          <span className="text-lg">{member.email}</span>
        </div>
        <div className="flex items-center gap-3">
          <i className="far fa-id-badge text-xs opacity-50"></i>
          <span className="text-lg">{member.year}</span>
        </div>
      </div>
    </div>
    <div className="flex-1 relative">
      <img src={HERO_IMAGES.member} className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-cream/80 backdrop-blur-sm" />
      <div className="absolute inset-0 flex flex-col items-center justify-center p-24 text-center">
        <h3 className="text-4xl font-serif text-forest mb-8 max-w-lg">Let's get you geared up for your next adventure.</h3>
        <div className="w-64 h-1 bg-sage/20 relative rounded-full overflow-hidden">
           <div className="absolute top-0 left-0 h-full bg-forest animate-[progress_2s_linear_forwards]" style={{ width: '100%' }}></div>
        </div>
      </div>
    </div>
    <style>{`
      @keyframes progress { from { width: 0%; } to { width: 100%; } }
    `}</style>
  </div>
);

/** ITEM SCAN PROMPT **/
export const ItemScanPrompt: React.FC<{ onScan: () => void, onBack: () => void, member: Member }> = ({ onScan, onBack, member }) => (
  <ScreenLayout showBack onBack={onBack} className="justify-center">
    <div className="fixed top-12 right-12 flex items-center gap-4 animate-fade-in">
       <div className="text-right">
          <p className="text-[10px] text-sage font-bold uppercase tracking-widest">{member.id}</p>
          <p className="text-forest font-medium">{member.name}</p>
       </div>
       <img src={member.avatar} className="w-10 h-10 rounded-full object-cover border border-sage/20" />
    </div>

    <div className="bg-white p-20 rounded-[48px] shadow-xl max-w-2xl w-full text-center border border-sage/5 animate-slide-up">
      <div className="mb-12">
        <div className="w-24 h-24 border-2 border-dashed border-sage/40 rounded-full flex items-center justify-center mx-auto mb-8">
           <i className="fas fa-barcode text-3xl text-sage"></i>
        </div>
        <h2 className="text-4xl font-serif text-forest mb-4 tracking-tight">Scan your gear item</h2>
        <p className="text-sage text-lg font-light">Hold the item tag near the scanner below.</p>
      </div>
      
      <Button variant="primary" onClick={onScan} className="w-full h-20 text-xl rounded-[24px]">
        Simulate Item Scan
      </Button>
      
      <button className="mt-8 text-sage uppercase tracking-widest text-xs font-bold hover:text-forest transition-colors">
        Browse Available Inventory
      </button>
    </div>
  </ScreenLayout>
);

/** ITEM SCANNED **/
export const ItemScanned: React.FC = () => (
  <ScreenLayout className="justify-center">
    <Spinner />
    <p className="text-sage mt-4 font-sans tracking-widest uppercase text-sm">Checking Availability</p>
  </ScreenLayout>
);

/** RETURN DATE SELECT **/
export const ReturnDateSelect: React.FC<{ 
  item: GearItem, 
  onConfirm: (date: string) => void,
  onBack: () => void 
}> = ({ item, onConfirm, onBack }) => {
  const [customDate, setCustomDate] = useState('');

  const handleQuickSelect = (days: number) => {
    const d = new Date();
    d.setDate(d.getDate() + days);
    onConfirm(d.toISOString().split('T')[0]);
  };

  return (
    <ScreenLayout showBack onBack={onBack} className="overflow-y-auto">
      <div className="w-full max-w-4xl pt-12 pb-24">
        <div className="bg-white rounded-[40px] overflow-hidden shadow-2xl border border-sage/5 flex flex-col md:flex-row mb-12">
          <div className="md:w-1/2 h-80 md:h-auto overflow-hidden">
            <img src={item.imageUrl} className="w-full h-full object-cover" alt={item.name} />
          </div>
          <div className="md:w-1/2 p-12 flex flex-col justify-center">
             <Badge variant="info">{item.category}</Badge>
             <h2 className="text-4xl font-serif text-forest mt-4 mb-2">{item.name}</h2>
             <p className="text-sage font-medium flex items-center gap-2 mb-6">
               <i className="fas fa-map-marker-alt text-xs opacity-50"></i> {item.location}
             </p>
             <p className="text-forest/60 text-lg font-light leading-relaxed">
               {item.description}
             </p>
          </div>
        </div>

        <div className="text-center mb-12">
           <h3 className="text-3xl font-serif text-forest mb-8">When will you return it?</h3>
           <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
             {[
               { label: 'Weekend', days: 3 },
               { label: '1 Week', days: 7 },
               { label: '2 Weeks', days: 14 },
               { label: 'Month', days: 30 }
             ].map((opt) => {
               const d = new Date();
               d.setDate(d.getDate() + opt.days);
               const dateStr = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
               return (
                 <button 
                   key={opt.label}
                   onClick={() => handleQuickSelect(opt.days)}
                   className="bg-white p-8 rounded-[24px] border-2 border-transparent hover:border-sage hover:translate-y-[-4px] shadow-sm transition-all group"
                 >
                   <p className="text-forest text-xl font-serif group-hover:text-forest mb-1">{opt.label}</p>
                   <p className="text-sage text-sm font-sans tracking-widest uppercase">Due {dateStr}</p>
                 </button>
               );
             })}
           </div>
        </div>

        <div className="max-w-md mx-auto text-center">
          <p className="text-sage/40 text-xs uppercase font-bold tracking-widest mb-4">Or choose a specific date</p>
          <div className="flex gap-4">
             <input 
               type="date" 
               className="flex-1 bg-white border-2 border-sage/20 rounded-[16px] p-4 text-forest focus:border-forest outline-none font-sans"
               onChange={(e) => setCustomDate(e.target.value)}
             />
             <Button onClick={() => onConfirm(customDate)} disabled={!customDate} className="px-8">
                Confirm
             </Button>
          </div>
        </div>
      </div>
    </ScreenLayout>
  );
};

/** CHECKOUT CONFIRM **/
export const CheckoutConfirm: React.FC<{
  member: Member,
  item: GearItem,
  date: string,
  onComplete: () => void,
  onBack: () => void
}> = ({ member, item, date, onComplete, onBack }) => (
  <ScreenLayout showBack onBack={onBack} className="justify-center">
    <div className="bg-white p-16 rounded-[48px] shadow-2xl max-w-2xl w-full border border-sage/5 animate-slide-up">
      <h2 className="text-4xl font-serif text-forest mb-12 text-center tracking-tight">Confirm Your Checkout</h2>
      
      <div className="space-y-8 mb-12">
        <div className="flex items-center gap-6 p-6 rounded-[24px] bg-off-white/50">
          <img src={item.imageUrl} className="w-24 h-24 object-cover rounded-[16px]" alt={item.name} />
          <div>
            <p className="text-[10px] font-bold text-sage uppercase tracking-[0.2em]">{item.id}</p>
            <h3 className="text-2xl font-serif text-forest">{item.name}</h3>
            <p className="text-sage text-sm italic">{item.location}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 border-y border-sage/10 py-8">
           <div>
              <p className="text-[10px] font-bold text-sage uppercase tracking-[0.2em] mb-2">Member</p>
              <p className="text-xl text-forest font-medium">{member.name}</p>
           </div>
           <div className="text-right">
              <p className="text-[10px] font-bold text-earth uppercase tracking-[0.2em] mb-2">Return By</p>
              <p className="text-xl text-earth font-serif">{new Date(date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
           </div>
        </div>
      </div>
      
      <div className="flex gap-4">
        <Button variant="outline" onClick={onBack} className="flex-1 border-sage/20 text-forest">
          Go Back
        </Button>
        <Button variant="primary" onClick={onComplete} className="flex-[2] h-20 text-xl rounded-[24px]">
          Complete Checkout
        </Button>
      </div>
    </div>
  </ScreenLayout>
);

/** CHECKOUT SUCCESS **/
export const CheckoutSuccess: React.FC<{ member: Member, item: GearItem, date: string }> = ({ member, item, date }) => (
  <div className="fixed inset-0 bg-cream flex flex-col items-center justify-center p-12 text-center animate-fade-in">
    <div className="mb-12">
      <div className="w-32 h-32 bg-teal rounded-full flex items-center justify-center mx-auto shadow-xl shadow-teal/20 animate-slide-up">
        <i className="fas fa-check text-cream text-5xl"></i>
      </div>
    </div>
    
    <h1 className="text-[64px] font-serif text-forest mb-6 tracking-tight animate-slide-up" style={{ animationDelay: '200ms' }}>
      All Set!
    </h1>
    
    <div className="space-y-4 animate-slide-up" style={{ animationDelay: '400ms' }}>
      <p className="text-3xl font-serif text-sage italic">Thank you, {member.name.split(' ')[0]}</p>
      <div className="bg-white px-8 py-4 rounded-full border border-sage/10 inline-block shadow-sm">
        <p className="text-forest font-medium">Please return the <span className="text-forest font-black">{item.name}</span> by {new Date(date).toLocaleDateString()}</p>
      </div>
      <p className="text-2xl font-serif text-earth mt-12 block">Have a great adventure 🏔️</p>
    </div>

    {/* Thin progress bar */}
    <div className="fixed bottom-0 left-0 h-2 bg-sage/10 w-full overflow-hidden">
       <div className="h-full bg-forest animate-[progress_3s_linear_forwards]" style={{ width: '100%' }}></div>
    </div>
  </div>
);

/** RETURN PROMPT **/
export const ReturnPrompt: React.FC<{
  member: Member,
  itemName: string,
  onReturn: () => void,
  onNew: () => void,
  onCancel: () => void
}> = ({ member, itemName, onReturn, onNew, onCancel }) => (
  <div className="fixed inset-0 flex bg-cream animate-fade-in">
    <div className="w-1/3 p-16 flex flex-col justify-center border-r border-sage/10">
      <img src={member.avatar} className="w-32 h-32 rounded-full object-cover shadow-xl mb-8" />
      <h2 className="text-5xl font-serif text-forest mb-4">Welcome back, {member.name.split(' ')[0]}</h2>
      <button onClick={onCancel} className="text-sage uppercase tracking-widest text-xs font-bold text-left hover:text-forest">Exit Session</button>
    </div>
    
    <div className="flex-1 p-24 flex flex-col justify-center">
      <div className="bg-white p-12 rounded-[40px] shadow-2xl border border-sage/5 mb-12 max-w-2xl animate-slide-up">
        <p className="text-sage font-sans uppercase tracking-[0.2em] text-xs mb-4">Active Checkout</p>
        <h3 className="text-3xl font-serif text-forest mb-6">{itemName}</h3>
        <div className="flex items-center gap-2">
           <Badge variant="info">Due Soon</Badge>
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-6 max-w-2xl animate-slide-up" style={{ animationDelay: '100ms' }}>
         <Button onClick={onReturn} className="h-24 text-xl rounded-[24px]">
            Return Item
         </Button>
         <Button variant="outline" onClick={onNew} className="h-24 text-xl rounded-[24px]">
            New Checkout
         </Button>
      </div>
    </div>
  </div>
);

/** RETURN ITEM SCAN **/
export const ReturnItemScan: React.FC<{ onScan: () => void, onBack: () => void }> = ({ onScan, onBack }) => (
  <ScreenLayout showBack onBack={onBack} className="justify-center">
    <div className="bg-white p-20 rounded-[48px] shadow-xl max-w-2xl w-full text-center border border-sage/5 animate-slide-up">
      <div className="mb-12">
        <div className="w-24 h-24 border-2 border-dashed border-teal/40 rounded-full flex items-center justify-center mx-auto mb-8">
           <i className="fas fa-qrcode text-3xl text-teal"></i>
        </div>
        <h2 className="text-4xl font-serif text-forest mb-4 tracking-tight">Return your gear</h2>
        <p className="text-sage text-lg font-light">Scan the equipment tag to complete the return.</p>
      </div>
      
      <Button variant="primary" onClick={onScan} className="w-full h-20 text-xl rounded-[24px]">
        Simulate Return Scan
      </Button>
    </div>
  </ScreenLayout>
);

/** RETURN SUCCESS **/
export const ReturnSuccess: React.FC<{ item: GearItem | null }> = ({ item }) => (
  <div className="fixed inset-0 bg-cream flex flex-col items-center justify-center p-12 text-center animate-fade-in">
    <div className="mb-12">
      <div className="w-32 h-32 bg-teal rounded-full flex items-center justify-center mx-auto shadow-xl shadow-teal/20">
        <i className="fas fa-check text-cream text-5xl"></i>
      </div>
    </div>
    
    <h1 className="text-[64px] font-serif text-forest mb-6 tracking-tight">Return Complete!</h1>
    <p className="text-3xl font-serif text-sage italic mb-12">Gear checked back in safely.</p>
    
    {item && (
      <div className="bg-white p-12 rounded-[40px] shadow-2xl border border-sage/5 w-full max-w-sm flex flex-col items-center animate-slide-up">
        <img src={item.imageUrl} className="w-full h-32 object-cover rounded-[24px] mb-6" alt={item.name} />
        <p className="text-sage font-sans uppercase tracking-[0.2em] text-xs mb-2">Shelf Storage Location</p>
        <p className="text-4xl font-serif text-forest">{item.location}</p>
      </div>
    )}

    <div className="fixed bottom-0 left-0 h-2 bg-sage/10 w-full overflow-hidden">
       <div className="h-full bg-forest animate-[progress_3s_linear_forwards]" style={{ width: '100%' }}></div>
    </div>
  </div>
);

/** ADMIN LOGIN **/
export const AdminLogin: React.FC<{ onLogin: (pw: string) => void, onCancel: () => void }> = ({ onLogin, onCancel }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = () => {
    if (password === 'admin123') {
      onLogin(password);
    } else {
      setError('Incorrect password');
      setTimeout(() => setError(''), 3000);
    }
  };

  return (
    <ScreenLayout className="justify-center bg-off-white">
      <div className="bg-white p-16 rounded-[40px] shadow-2xl max-w-md w-full border border-sage/5 animate-slide-up">
        <h2 className="text-4xl font-serif text-forest mb-12 text-center">Admin Access</h2>
        <Input 
          label="Password" 
          type="password" 
          placeholder="Enter credential"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
        />
        {error && <p className="text-warm-red mb-4 text-center font-bold text-sm">{error}</p>}
        <div className="flex flex-col gap-4">
          <Button onClick={handleLogin} className="w-full h-16 rounded-[20px]">Login to Dashboard</Button>
          <Button variant="ghost" onClick={onCancel} className="text-sage/60 uppercase tracking-widest text-[10px] font-bold">Cancel Access</Button>
        </div>
      </div>
    </ScreenLayout>
  );
};

/** ADMIN DASHBOARD **/
export const AdminDashboard: React.FC<{ 
  activeTab: AdminTab, 
  onSetTab: (tab: AdminTab) => void,
  onLogout: () => void,
  children: React.ReactNode
}> = ({ activeTab, onSetTab, onLogout, children }) => (
  <div className="fixed inset-0 bg-off-white flex flex-col animate-fade-in overflow-hidden">
    {/* Admin Header */}
    <div className="h-20 bg-forest flex items-center justify-between px-12">
       <div className="flex items-center gap-4">
          <h2 className="text-cream font-serif text-2xl tracking-widest uppercase">Admin Panel</h2>
       </div>
       <div className="flex bg-pine/50 p-1 rounded-full">
         {[
           { id: 'inventory', label: 'Inventory' },
           { id: 'add', label: 'Add Item' },
           { id: 'checkouts', label: 'Active Checkouts' }
         ].map(tab => (
           <button 
             key={tab.id}
             onClick={() => onSetTab(tab.id as AdminTab)}
             className={`px-8 py-2 rounded-full font-sans text-sm font-medium transition-all ${activeTab === tab.id ? 'bg-cream text-forest' : 'text-cream/60 hover:text-cream'}`}
           >
             {tab.label}
           </button>
         ))}
       </div>
       <Button variant="ghost" onClick={onLogout} className="text-cream/80 min-h-0 py-2 hover:text-cream hover:bg-white/10">
          <i className="fas fa-sign-out-alt"></i>
          Logout
       </Button>
    </div>

    {/* Content Area */}
    <div className="flex-1 overflow-y-auto p-12">
      <div className="max-w-7xl mx-auto">
        {children}
      </div>
    </div>
  </div>
);

/** ADMIN INVENTORY VIEW **/
export const AdminInventoryView: React.FC<{ 
  inventory: GearItem[], 
  checkouts: CheckoutRecord[],
  onEdit: (item: GearItem) => void 
}> = ({ inventory, checkouts, onEdit }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 w-full animate-fade-in">
    {inventory.map(item => {
      const activeCo = checkouts.find(co => co.itemId === item.id);
      return (
        <div key={item.id} className="bg-white rounded-[32px] overflow-hidden border border-sage/10 group hover:shadow-2xl transition-all hover:translate-y-[-4px]">
          <div className="h-48 bg-cream overflow-hidden relative">
            <img src={item.imageUrl} className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all" />
            <div className="absolute top-4 left-4 flex gap-2">
              <Badge variant={item.status === 'available' ? 'success' : 'danger'}>{item.status.replace('_', ' ')}</Badge>
            </div>
          </div>
          <div className="p-8">
            <div className="flex justify-between items-start mb-4">
               <div>
                  <p className="text-[10px] text-sage font-bold uppercase tracking-widest">{item.id}</p>
                  <h3 className="text-2xl font-serif text-forest">{item.name}</h3>
               </div>
               <button onClick={() => onEdit(item)} className="text-sage hover:text-forest">
                  <i className="fas fa-edit"></i>
               </button>
            </div>
            <p className="text-sage text-sm font-medium mb-6 flex items-center gap-2">
               <i className="fas fa-map-marker-alt opacity-40"></i> {item.location}
            </p>
            {activeCo ? (
              <div className="pt-6 border-t border-sage/5">
                <p className="text-[10px] text-sage uppercase tracking-widest font-bold mb-2">Checked out to</p>
                <div className="flex justify-between items-center">
                   <p className="text-forest font-medium">{activeCo.memberName}</p>
                   <p className="text-xs text-earth font-serif">Due {new Date(activeCo.returnDate).toLocaleDateString()}</p>
                </div>
              </div>
            ) : (
              <div className="pt-6 border-t border-sage/5">
                 <p className="text-[10px] text-teal uppercase tracking-widest font-bold">Ready for adventure</p>
              </div>
            )}
          </div>
        </div>
      );
    })}
  </div>
);

/** ADMIN ADD/EDIT ITEM FORM **/
export const AdminItemForm: React.FC<{ 
  initialData?: GearItem | null, 
  onSave: (item: GearItem) => void,
  onDelete?: (id: string) => void,
  nextId: string
}> = ({ initialData, onSave, onDelete, nextId }) => {
  const [formData, setFormData] = useState<GearItem>(initialData || {
    id: nextId,
    name: '',
    category: CATEGORIES[0],
    quantity: 1,
    location: '',
    imageUrl: '',
    description: '',
    status: 'available'
  });
  const [showSuccess, setShowSuccess] = useState(false);
  const [generatedId, setGeneratedId] = useState(initialData?.id || '');

  const handleGenerateId = () => {
    setGeneratedId(nextId);
    setFormData(prev => ({ ...prev, id: nextId }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ ...formData, id: generatedId });
    setShowSuccess(true);
  };

  if (showSuccess) {
    return (
      <div className="flex flex-col items-center justify-center p-24 bg-white rounded-[48px] shadow-2xl border border-sage/5 text-center animate-fade-in">
        <div className="w-24 h-24 bg-teal rounded-full flex items-center justify-center mx-auto mb-12 shadow-xl shadow-teal/10">
          <i className="fas fa-check text-cream text-4xl"></i>
        </div>
        <h2 className="text-4xl font-serif text-forest mb-4">Item Cataloged</h2>
        <div className="mt-12 p-8 bg-off-white rounded-[32px] border border-sage/10 w-full max-w-xs">
           <p className="text-[10px] text-sage font-bold uppercase tracking-widest mb-4">Print Security Tag</p>
           <div className="aspect-square bg-white rounded-2xl flex flex-col items-center justify-center p-6 mb-4">
              <div className="border-4 border-forest w-full h-full flex flex-col items-center justify-center">
                 <p className="text-forest font-black text-2xl tracking-tighter">{generatedId}</p>
                 <div className="w-3/4 h-1 bg-forest mt-2"></div>
              </div>
           </div>
           <p className="text-forest font-sans text-xs font-bold uppercase tracking-widest">Attach to Gear</p>
        </div>
        <p className="text-sage/40 font-bold uppercase tracking-[0.2em] text-[10px] mt-12 animate-pulse">Syncing Database...</p>
      </div>
    );
  }

  return (
    <div className="flex justify-center">
      <form onSubmit={handleSubmit} className="w-full max-w-4xl bg-white p-12 md:p-16 rounded-[48px] shadow-2xl border border-sage/5 animate-slide-up">
        <h2 className="text-4xl font-serif text-forest mb-12">{initialData ? 'Update Record' : 'Add New Gear'}</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="col-span-full">
             <Input 
               label="Item Designation" 
               required 
               placeholder="REI Co-op Trail 5 Waistpack"
               value={formData.name} 
               onChange={e => setFormData({...formData, name: e.target.value})} 
             />
          </div>
          
          <Select 
            label="Equipment Category" 
            options={CATEGORIES} 
            value={formData.category} 
            onChange={e => setFormData({...formData, category: e.target.value})} 
          />
          
          <Input 
            label="Location in Shed" 
            placeholder="e.g. Wall Hook 12" 
            value={formData.location} 
            onChange={e => setFormData({...formData, location: e.target.value})} 
          />

          <Input 
            label="Product Image URL" 
            placeholder="https://images.unsplash.com/..." 
            value={formData.imageUrl} 
            onChange={e => setFormData({...formData, imageUrl: e.target.value})} 
          />

          <Input 
            label="Stock Quantity" 
            type="number" 
            value={formData.quantity} 
            onChange={e => setFormData({...formData, quantity: parseInt(e.target.value)})} 
          />

          <div className="col-span-full">
            <label className="block text-forest/60 text-xs font-bold uppercase mb-2 tracking-widest">Item Description</label>
            <textarea 
              className="w-full bg-white border-2 border-sage/30 text-forest rounded-[16px] p-6 text-lg font-sans outline-none focus:border-forest/60 h-40 transition-all"
              placeholder="Technical specs, condition notes..."
              value={formData.description}
              onChange={e => setFormData({...formData, description: e.target.value})}
            />
          </div>
        </div>

        <div className="mt-12 p-8 bg-off-white/80 rounded-[32px] flex items-center justify-between border border-sage/10">
          <div>
            <p className="text-sage font-bold text-[10px] uppercase tracking-widest mb-1">Generated ID</p>
            <p className="text-3xl font-serif text-forest">{generatedId || 'Not Assigned'}</p>
          </div>
          {!generatedId && <Button type="button" variant="outline" onClick={handleGenerateId}>Assign Next ID</Button>}
          {generatedId && (
            <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center p-2 shadow-sm">
               <div className="border-2 border-forest w-full h-full flex items-center justify-center text-[8px] font-black text-forest tracking-tighter text-center">QR-TAG</div>
            </div>
          )}
        </div>

        <div className="flex gap-6 mt-12">
          <Button type="submit" disabled={!generatedId} className="flex-1 h-20 text-xl rounded-[24px]">
            {initialData ? 'Update Collection' : 'Catalog Gear Item'}
          </Button>
          {initialData && onDelete && (
            <Button type="button" variant="ghost" className="text-warm-red hover:bg-warm-red/5" onClick={() => window.confirm('Permanently remove from collection?') && onDelete(initialData.id)}>
              Deaccession
            </Button>
          )}
        </div>
      </form>
    </div>
  );
};

/** ADMIN CHECKOUTS VIEW **/
export const AdminCheckoutsView: React.FC<{ 
  checkouts: CheckoutRecord[],
  onMarkReturned: (id: string) => void 
}> = ({ checkouts, onMarkReturned }) => {
  const getDueStatus = (date: string) => {
    const due = new Date(date).getTime();
    const now = new Date().getTime();
    const diff = Math.ceil((due - now) / (1000 * 60 * 60 * 24));
    if (diff < 0) return { label: 'OVERDUE', color: 'text-warm-red', dot: 'bg-warm-red' };
    if (diff <= 2) return { label: 'DUE SOON', color: 'text-earth', dot: 'bg-earth' };
    return { label: 'ON TIME', color: 'text-sage', dot: 'bg-sage' };
  };

  return (
    <div className="w-full bg-white rounded-[48px] shadow-2xl border border-sage/5 overflow-hidden animate-fade-in">
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-forest text-cream/60 text-[10px] font-bold uppercase tracking-widest">
            <tr>
              <th className="px-12 py-6">Member Details</th>
              <th className="px-12 py-6">Equipment</th>
              <th className="px-12 py-6">Due Date</th>
              <th className="px-12 py-6">Status</th>
              <th className="px-12 py-6 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-sage/5">
            {checkouts.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-12 py-32 text-center">
                   <p className="text-2xl font-serif text-sage italic">No gear currently checked out.</p>
                </td>
              </tr>
            ) : (
              checkouts.map(co => {
                const status = getDueStatus(co.returnDate);
                return (
                  <tr key={co.id} className="hover:bg-off-white/30 transition-colors">
                    <td className="px-12 py-10">
                      <p className="font-serif text-2xl text-forest">{co.memberName}</p>
                      <p className="text-[10px] text-sage font-bold tracking-widest uppercase">{co.memberId}</p>
                    </td>
                    <td className="px-12 py-10">
                      <p className="font-medium text-forest text-lg">{co.itemName}</p>
                      <p className="text-[10px] text-sage font-bold tracking-widest uppercase">{co.itemId}</p>
                    </td>
                    <td className="px-12 py-10">
                      <p className="text-lg text-forest font-serif">{new Date(co.returnDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</p>
                    </td>
                    <td className="px-12 py-10">
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${status.dot}`}></div>
                        <span className={`text-[10px] font-bold tracking-widest uppercase ${status.color}`}>{status.label}</span>
                      </div>
                    </td>
                    <td className="px-12 py-10 text-right">
                      <Button variant="outline" className="min-h-0 py-3 px-6 text-xs uppercase tracking-widest border-sage/20 text-forest" onClick={() => window.confirm(`Confirm return of ${co.itemName}?`) && onMarkReturned(co.id)}>
                        Mark Returned
                      </Button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
