import React, { useState, useEffect } from 'react';

const QuickD = () => {
  const [view, setView] = useState('customer'); // customer, vendor, admin
  const [vendors, setVendors] = useState([]); // Admin approval list
  const [products, setProducts] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [myEarnings, setMyEarnings] = useState(0); // Admin Commission Wallet

  // --- 1. ADMIN LOGIC (Aapka Control) ---
  const approveVendor = (id) => {
    setVendors(vendors.map(v => v.id === id ? { ...v, status: 'approved' } : v));
    alert("Dukaandaar Approved! Ab wo saaman bech sakta hai.");
  };

  // --- 2. VENDOR LOGIC (Dukaandaar) ---
  const handleSignup = (e) => {
    e.preventDefault();
    const newVendor = {
      id: Date.now(),
      name: e.target.shopName.value,
      status: 'pending', // Approval chahiye
      details: e.target.details.value
    };
    setVendors([...vendors, newVendor]);
    alert("Notification sent to Admin! Approval ka intezar karein.");
  };

  const addProduct = (e) => {
    e.preventDefault();
    const newProd = {
      id: Date.now(),
      name: e.target.pName.value,
      price: parseFloat(e.target.price.value),
      img: "https://via.placeholder.com/150", // Image upload logic
      category: e.target.cat.value
    };
    setProducts([...products, newProd]);
    alert("Product Updated!");
  };

  // --- 3. CUSTOMER & COMMISSION LOGIC ---
  const placeOrder = (prod) => {
    const commission = prod.price * 0.05; // 5% Aapka
    setMyEarnings(prev => prev + commission);
    setNotifications([...notifications, { id: Date.now(), item: prod.name, status: 'new' }]);
    alert(`Order Request Sent to Vendor!\nTotal: Rs.${prod.price}\n(Quick D Fee: Rs.${commission} added to Admin)`);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Top Bar */}
      <nav className="bg-yellow-400 p-4 shadow-md flex justify-between items-center">
        <h1 className="text-2xl font-black italic">QUICK D</h1>
        <div className="space-x-2 text-xs font-bold">
          <button onClick={() => setView('customer')} className="bg-white p-1 rounded">Customer</button>
          <button onClick={() => setView('vendor')} className="bg-white p-1 rounded">Vendor</button>
          <button onClick={() => setView('admin')} className="bg-black text-white p-1 rounded">Admin Panel</button>
        </div>
      </nav>

      {/* ADMIN VIEW */}
      {view === 'admin' && (
        <div className="p-4">
          <h2 className="font-bold text-xl mb-4">Admin Dashboard</h2>
          <div className="bg-blue-600 text-white p-4 rounded-lg mb-4">
            <p>Total Commission Earned: <span className="text-2xl font-bold">Rs. {myEarnings}</span></p>
            <p className="text-xs">Bank: Your Details Linked ✅</p>
          </div>
          <h3 className="font-bold">Pending Approvals:</h3>
          {vendors.filter(v => v.status === 'pending').map(v => (
            <div key={v.id} className="bg-white p-3 mt-2 flex justify-between shadow rounded">
              <span>{v.name} ({v.details})</span>
              <button onClick={() => approveVendor(v.id)} className="bg-green-500 text-white px-3 py-1 rounded">Approve Now</button>
            </div>
          ))}
        </div>
      )}

      {/* VENDOR VIEW */}
      {view === 'vendor' && (
        <div className="p-4">
          <div className="bg-white p-6 rounded-xl shadow-lg border-2 border-yellow-400">
            <h2 className="font-bold text-lg mb-4">Vendor Portal</h2>
            <form onSubmit={handleSignup} className="space-y-2 mb-6">
              <input name="shopName" placeholder="Shop Name" className="w-full border p-2 rounded" required />
              <input name="details" placeholder="Contact/Address" className="w-full border p-2 rounded" required />
              <button type="submit" className="w-full bg-black text-white py-2 rounded">Register Shop</button>
            </form>

            <h3 className="font-bold mt-4">Add/Update Products</h3>
            <form onSubmit={addProduct} className="space-y-2 mt-2">
              <input name="pName" placeholder="Product Name" className="w-full border p-2 rounded" />
              <input name="price" placeholder="Price (Rs)" className="w-full border p-2 rounded" />
              <select name="cat" className="w-full border p-2 rounded">
                <option>Food</option><option>Electronics</option><option>Groceries</option><option>Clothes</option>
              </select>
              <button type="submit" className="w-full bg-green-600 text-white py-2 rounded">Upload & Fix Price</button>
            </form>
          </div>
        </div>
      )}

      {/* CUSTOMER VIEW */}
      {view === 'customer' && (
        <div className="p-4">
          <div className="flex justify-between items-center mb-4">
            <span className="bg-white px-3 py-1 rounded-full text-xs shadow">📍 Kathmandu, Nepal (Current)</span>
          </div>
          <div className="grid grid-cols-4 gap-2 mb-4">
            {['Food', 'Clothes', 'Electronics', 'Groceries'].map(c => (
              <button className="bg-white p-2 rounded shadow text-[10px] font-bold">{c}</button>
            ))}
          </div>
          <div className="space-y-3">
            {products.map(p => (
              <div key={p.id} className="bg-white p-3 rounded-xl shadow flex items-center justify-between border-l-4 border-yellow-400">
                <div>
                  <h4 className="font-bold">{p.name}</h4>
                  <p className="text-sm text-gray-500">Price: Rs. {p.price}</p>
                </div>
                <button onClick={() => placeOrder(p)} className="bg-yellow-400 px-4 py-2 rounded-full font-bold text-xs">ORDER NOW</button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default QuickD;
