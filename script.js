/* =============================================
   ROYAL BUFFET — script.js
   ============================================= */
   "use strict";

   /* =============================================
      DATA: MENU ITEMS
      ============================================= */
   const MENU = [
     // Thai
     { id: 1, name: "ต้มยำกุ้ง", nameEn: "Tom Yum Goong", emoji: "🍲", cat: "thai", price: 0, badge: "popular", extra: false },
     { id: 2, name: "ผัดไทย", nameEn: "Pad Thai", emoji: "🥘", cat: "thai", price: 0, badge: "popular", extra: false },
     { id: 3, name: "แกงเขียวหวาน", nameEn: "Green Curry", emoji: "🍛", cat: "thai", price: 0, badge: null, extra: false },
     { id: 4, name: "ส้มตำ", nameEn: "Som Tam", emoji: "🥗", cat: "thai", price: 0, badge: null, extra: false },
     { id: 5, name: "ข้าวผัดกุ้ง", nameEn: "Fried Rice Shrimp", emoji: "🍚", cat: "thai", price: 0, badge: null, extra: false },
     { id: 6, name: "ลาบหมู", nameEn: "Laab Moo", emoji: "🥩", cat: "thai", price: 0, badge: "new", extra: false },
     // Japanese
     { id: 7, name: "ซาชิมิรวม", nameEn: "Assorted Sashimi", emoji: "🐟", cat: "japanese", price: 0, badge: "popular", extra: false },
     { id: 8, name: "ซูชิแซลมอน", nameEn: "Salmon Sushi", emoji: "🍱", cat: "japanese", price: 0, badge: null, extra: false },
     { id: 9, name: "ราเมน", nameEn: "Ramen", emoji: "🍜", cat: "japanese", price: 0, badge: null, extra: false },
     { id: 10, name: "เทมปุระ", nameEn: "Tempura", emoji: "🍤", cat: "japanese", price: 0, badge: "new", extra: false },
     { id: 11, name: "ยากินิคุ", nameEn: "Yakiniku", emoji: "🥩", cat: "japanese", price: 0, badge: null, extra: false },
     // Seafood
     { id: 12, name: "กุ้งล็อบสเตอร์", nameEn: "Lobster", emoji: "🦞", cat: "seafood", price: 299, badge: "premium", extra: true },
     { id: 13, name: "ปูอลาสก้า", nameEn: "Alaska Crab", emoji: "🦀", cat: "seafood", price: 249, badge: "premium", extra: true },
     { id: 14, name: "หอยเชลล์", nameEn: "Scallop", emoji: "🐚", cat: "seafood", price: 0, badge: "popular", extra: false },
     { id: 15, name: "กุ้งแม่น้ำ", nameEn: "River Prawn", emoji: "🍤", cat: "seafood", price: 0, badge: null, extra: false },
     { id: 16, name: "ปลาแซลมอน", nameEn: "Salmon Steak", emoji: "🐠", cat: "seafood", price: 0, badge: null, extra: false },
     // Grill
     { id: 17, name: "เนื้อวากิว", nameEn: "Wagyu Beef", emoji: "🥩", cat: "grill", price: 399, badge: "premium", extra: true },
     { id: 18, name: "หมูกระทะ", nameEn: "Pork BBQ", emoji: "🍖", cat: "grill", price: 0, badge: "popular", extra: false },
     { id: 19, name: "ไก่ย่างเกาหลี", nameEn: "Korean BBQ Chicken", emoji: "🍗", cat: "grill", price: 0, badge: null, extra: false },
     { id: 20, name: "ไส้กรอก", nameEn: "Sausage", emoji: "🌭", cat: "grill", price: 0, badge: null, extra: false },
     // Dessert
     { id: 21, name: "ไอศครีม", nameEn: "Ice Cream", emoji: "🍦", cat: "dessert", price: 0, badge: "popular", extra: false },
     { id: 22, name: "เค้กช็อกโกแลต", nameEn: "Chocolate Cake", emoji: "🍰", cat: "dessert", price: 0, badge: null, extra: false },
     { id: 23, name: "วาฟเฟิล", nameEn: "Waffle", emoji: "🧇", cat: "dessert", price: 0, badge: "new", extra: false },
     { id: 24, name: "บิงซู", nameEn: "Bingsu", emoji: "🍧", cat: "dessert", price: 0, badge: null, extra: false },
     { id: 25, name: "ครัวซองต์", nameEn: "Croissant", emoji: "🥐", cat: "dessert", price: 0, badge: null, extra: false },
     // Drinks
     { id: 26, name: "น้ำผลไม้สด", nameEn: "Fresh Juice", emoji: "🥤", cat: "drink", price: 0, badge: null, extra: false },
     { id: 27, name: "ชานมไข่มุก", nameEn: "Bubble Tea", emoji: "🧋", cat: "drink", price: 0, badge: "popular", extra: false },
     { id: 28, name: "กาแฟ", nameEn: "Coffee", emoji: "☕", cat: "drink", price: 0, badge: null, extra: false },
     { id: 29, name: "น้ำอัดลม", nameEn: "Soft Drink", emoji: "🥛", cat: "drink", price: 0, badge: null, extra: false },
     { id: 30, name: "น้ำแร่", nameEn: "Mineral Water", emoji: "💧", cat: "drink", price: 0, badge: null, extra: false },
   ];
   
   /* =============================================
      STATE
      ============================================= */
   let state = {
     activeCat: "all",
     search: "",
     cart: [],            // {id, name, emoji, qty, unitPrice, extra}
     orders: [],          // {id, tableNum, items, status, total, time, note, guests}
     transactions: [],    // {id, type, name, cat, amount, date}
     guests: { adult: 2, child: 0, student: 0 },
     tableNum: 1,
     txType: "income",
     orderCounter: 1,
   };
   
   const PRICES = { adult: 599, child: 299, student: 399 };
   
   /* =============================================
      INIT
      ============================================= */
   window.addEventListener("DOMContentLoaded", () => {
     // Set today date for tx
     document.getElementById("txDate").value = new Date().toISOString().split("T")[0];
   
     // Seed some demo transactions
     seedDemoData();
   
     initLoader();
     initCursor();
     initParticles();
     initNavbar();
     initClock();
     renderMenu();
     renderCart();
     renderOrders();
     renderFinance();
     updateTableTotal();
     updateCartBadge();
   });
   
   /* =============================================
      LOADER
      ============================================= */
   function initLoader() {
     setTimeout(() => {
       document.getElementById("loader").classList.add("hide");
     }, 1800);
   }
   
   /* =============================================
      CURSOR
      ============================================= */
   function initCursor() {
     const c = document.getElementById("cursor");
     const r = document.getElementById("cursorRing");
     let rx = 0, ry = 0;
     document.addEventListener("mousemove", (e) => {
       c.style.left = e.clientX + "px";
       c.style.top = e.clientY + "px";
       rx += (e.clientX - rx) * 0.18;
       ry += (e.clientY - ry) * 0.18;
     });
     function animRing() {
       r.style.left = rx + "px";
       r.style.top = ry + "px";
       requestAnimationFrame(animRing);
     }
     animRing();
   }
   
   /* =============================================
      PARTICLES
      ============================================= */
   function initParticles() {
     const canvas = document.getElementById("particles");
     const ctx = canvas.getContext("2d");
     let particles = [];
   
     function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
     resize();
     window.addEventListener("resize", resize);
   
     const emojis = ["✨", "🌟", "⭐", "💫", "🍀"];
     class P {
       constructor() { this.reset(); }
       reset() {
         this.x = Math.random() * canvas.width;
         this.y = Math.random() * canvas.height;
         this.size = Math.random() * 1.5 + 0.5;
         this.vx = (Math.random() - 0.5) * 0.3;
         this.vy = -Math.random() * 0.4 - 0.1;
         this.alpha = Math.random() * 0.3 + 0.05;
         this.color = `rgba(201,146,42,${this.alpha})`;
       }
       update() { this.x += this.vx; this.y += this.vy; if (this.y < -5) this.reset(); }
       draw() { ctx.beginPath(); ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2); ctx.fillStyle = this.color; ctx.fill(); }
     }
     for (let i = 0; i < 60; i++) particles.push(new P());
   
     function animate() {
       ctx.clearRect(0, 0, canvas.width, canvas.height);
       particles.forEach(p => { p.update(); p.draw(); });
       requestAnimationFrame(animate);
     }
     animate();
   }
   
   /* =============================================
      CLOCK
      ============================================= */
   function initClock() {
     function tick() {
       const now = new Date();
       const d = now.toLocaleDateString("th-TH", { weekday: "short", day: "numeric", month: "short" });
       const t = now.toLocaleTimeString("th-TH", { hour: "2-digit", minute: "2-digit" });
       document.getElementById("navTime").textContent = `${d} · ${t}`;
     }
     tick();
     setInterval(tick, 1000);
   }
   
   /* =============================================
      NAVBAR / PAGE SWITCHING
      ============================================= */
   function initNavbar() {
     const tabs = document.querySelectorAll(".nav-tab");
     tabs.forEach(tab => {
       tab.addEventListener("click", () => {
         const page = tab.dataset.page;
         switchPage(page);
       });
     });
     document.getElementById("menuToggle").addEventListener("click", () => {
       document.querySelector(".nav-tabs").classList.toggle("open");
     });
     // Category buttons
     document.querySelectorAll(".cat-btn").forEach(btn => {
       btn.addEventListener("click", () => {
         document.querySelectorAll(".cat-btn").forEach(b => b.classList.remove("active"));
         btn.classList.add("active");
         state.activeCat = btn.dataset.cat;
         renderMenu();
       });
     });
     // Search
     const searchInput = document.getElementById("searchInput");
     searchInput.addEventListener("input", () => {
       state.search = searchInput.value.toLowerCase();
       renderMenu();
     });
     document.getElementById("clearSearch").addEventListener("click", () => {
       searchInput.value = "";
       state.search = "";
       renderMenu();
     });
     // Table num
     document.getElementById("tableNum").addEventListener("input", (e) => {
       state.tableNum = parseInt(e.target.value) || 1;
     });
   }
   
   function switchPage(page) {
     document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
     document.querySelectorAll(".nav-tab").forEach(t => t.classList.remove("active"));
     document.getElementById("page-" + page).classList.add("active");
     document.querySelector(`.nav-tab[data-page="${page}"]`).classList.add("active");
     document.querySelector(".nav-tabs").classList.remove("open");
     window.scrollTo({ top: 0, behavior: "smooth" });
   
     if (page === "cart") renderCart();
     if (page === "orders") renderOrders();
     if (page === "finance") renderFinance();
   }
   
   /* =============================================
      GUESTS & TABLE TOTAL
      ============================================= */
   function adjustGuests(type, delta) {
     state.guests[type] = Math.max(0, state.guests[type] + delta);
     if (state.guests.adult < 1 && delta < 0 && type === "adult") state.guests.adult = 0;
     document.getElementById("adultCount").textContent = state.guests.adult;
     document.getElementById("childCount").textContent = state.guests.child;
     document.getElementById("studentCount").textContent = state.guests.student;
     updateTableTotal();
   }
   function updateTableTotal() {
     const g = state.guests;
     const total = g.adult * PRICES.adult + g.child * PRICES.child + g.student * PRICES.student;
     document.getElementById("tableTotal").textContent = "฿" + total.toLocaleString("th-TH");
   }
   function getTableTotal() {
     const g = state.guests;
     return g.adult * PRICES.adult + g.child * PRICES.child + g.student * PRICES.student;
   }
   
   /* =============================================
      RENDER MENU
      ============================================= */
   function renderMenu() {
     const grid = document.getElementById("menuGrid");
     const filtered = MENU.filter(item => {
       const catOk = state.activeCat === "all" || item.cat === state.activeCat;
       const searchOk = !state.search || item.name.includes(state.search) || item.nameEn.toLowerCase().includes(state.search);
       return catOk && searchOk;
     });
   
     if (filtered.length === 0) {
       grid.innerHTML = `<div style="grid-column:1/-1; padding:40px; text-align:center; color:var(--text3)">
         <div style="font-size:3rem">🔍</div>
         <p style="margin-top:10px">ไม่พบเมนูที่ค้นหา</p>
       </div>`;
       return;
     }
   
     grid.innerHTML = filtered.map((item, i) => {
       const cartItem = state.cart.find(c => c.id === item.id);
       const qty = cartItem ? cartItem.qty : 0;
       const inCart = qty > 0;
       return `
         <div class="menu-card" style="animation-delay:${i * 0.04}s" onclick="openMenuModal(${item.id})">
           ${item.badge ? `<div class="menu-badge ${item.badge === 'new' ? 'new' : item.badge === 'popular' ? 'popular' : ''}">${item.badge === 'popular' ? '🔥 ยอดนิยม' : item.badge === 'new' ? '✨ ใหม่' : '💎 พิเศษ'}</div>` : ""}
           <div class="menu-emoji">${item.emoji}</div>
           <div class="menu-info">
             <div class="menu-name">${item.name}</div>
             <div class="menu-name-en">${item.nameEn}</div>
             <div class="menu-price">
               ${item.extra ? `฿${item.price.toLocaleString()} <span>/ จาน</span>` : `<span>ฟรี (รวมบุฟเฟ่ต์)</span>`}
             </div>
             <div class="menu-footer" onclick="event.stopPropagation()">
               <div class="menu-qty-ctrl">
                 <button class="m-qty-btn" onclick="changeCartQty(${item.id}, -1)">−</button>
                 <span class="m-qty">${qty}</span>
                 <button class="m-qty-btn" onclick="changeCartQty(${item.id}, 1)">+</button>
               </div>
               <button class="add-cart-btn ${inCart ? 'in-cart' : ''}" onclick="addToCart(${item.id})">
                 <i class="fas fa-${inCart ? 'check' : 'plus'}"></i> ${inCart ? 'ในตะกร้า' : 'เพิ่ม'}
               </button>
             </div>
           </div>
         </div>
       `;
     }).join("");
   }
   
   /* =============================================
      CART FUNCTIONS
      ============================================= */
   function addToCart(id) {
     const item = MENU.find(m => m.id === id);
     if (!item) return;
     const existing = state.cart.find(c => c.id === id);
     if (existing) {
       existing.qty++;
     } else {
       state.cart.push({ id: item.id, name: item.name, emoji: item.emoji, qty: 1, unitPrice: item.price, extra: item.extra });
     }
     updateCartBadge();
     renderMenu();
     showToast("🛒 เพิ่ม " + item.name + " แล้ว!", "success");
     animateFab();
   }
   
   function changeCartQty(id, delta) {
     const idx = state.cart.findIndex(c => c.id === id);
     if (idx === -1 && delta > 0) { addToCart(id); return; }
     if (idx === -1) return;
     state.cart[idx].qty += delta;
     if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
     updateCartBadge();
     renderMenu();
     renderCart();
   }
   
   function removeFromCart(id) {
     state.cart = state.cart.filter(c => c.id !== id);
     updateCartBadge();
     renderMenu();
     renderCart();
   }
   
   function updateCartBadge() {
     const total = state.cart.reduce((s, c) => s + c.qty, 0);
     document.getElementById("cartBadge").textContent = total;
     document.getElementById("fabBadge").textContent = total;
     document.getElementById("fabCart").style.display = total > 0 || true ? "flex" : "none";
   }
   
   function animateFab() {
     const fab = document.getElementById("fabCart");
     fab.style.transform = "scale(1.3)";
     setTimeout(() => fab.style.transform = "", 200);
   }
   
   function getCartExtraTotal() {
     return state.cart.filter(c => c.extra).reduce((s, c) => s + c.unitPrice * c.qty, 0);
   }
   
   function renderCart() {
     const list = document.getElementById("cartList");
     const empty = document.getElementById("cartEmpty");
     const summary = document.getElementById("cartSummary");
   
     if (state.cart.length === 0) {
       list.innerHTML = "";
       list.appendChild(empty);
       empty.style.display = "flex";
       summary.style.display = "none";
       return;
     }
     empty.style.display = "none";
     summary.style.display = "block";
   
     list.innerHTML = state.cart.map(item => `
       <div class="cart-item">
         <div class="cart-emoji">${item.emoji}</div>
         <div class="cart-item-info">
           <div class="cart-item-name">${item.name}</div>
           <div class="cart-item-price">${item.extra ? `฿${item.unitPrice.toLocaleString()} × ${item.qty}` : "รวมในบุฟเฟ่ต์"}</div>
         </div>
         <div class="cart-item-ctrl">
           <button class="ci-qty-btn del" onclick="changeCartQty(${item.id}, -1)">−</button>
           <span class="ci-qty">${item.qty}</span>
           <button class="ci-qty-btn" onclick="changeCartQty(${item.id}, 1)">+</button>
         </div>
         <div class="cart-item-total">${item.extra ? `฿${(item.unitPrice * item.qty).toLocaleString()}` : "ฟรี"}</div>
         <button class="remove-btn" onclick="removeFromCart(${item.id})"><i class="fas fa-trash"></i></button>
       </div>
     `).join("");
   
     const buffetTotal = getTableTotal();
     const extraTotal = getCartExtraTotal();
     const grandTotal = buffetTotal + extraTotal;
     document.getElementById("s-buffet").textContent = "฿" + buffetTotal.toLocaleString("th-TH");
     document.getElementById("s-extra").textContent = "฿" + extraTotal.toLocaleString("th-TH");
     document.getElementById("s-total").textContent = "฿" + grandTotal.toLocaleString("th-TH");
   }
   
   /* =============================================
      PLACE ORDER
      ============================================= */
   function placeOrder() {
     if (state.cart.length === 0) { showToast("กรุณาเลือกเมนูก่อน", "error"); return; }
     const buffetTotal = getTableTotal();
     if (buffetTotal === 0) { showToast("กรุณาระบุจำนวนผู้เข้าร่วม", "error"); return; }
   
     const note = document.getElementById("orderNote").value;
     const grandTotal = buffetTotal + getCartExtraTotal();
   
     const order = {
       id: "ORD-" + String(state.orderCounter++).padStart(4, "0"),
       tableNum: document.getElementById("tableNum").value,
       items: [...state.cart],
       status: "pending",
       total: grandTotal,
       time: new Date().toLocaleTimeString("th-TH", { hour: "2-digit", minute: "2-digit" }),
       note,
       guests: { ...state.guests },
     };
   
     state.orders.unshift(order);
   
     // Auto-add income transaction
     state.transactions.push({
       id: "TX-" + Date.now(),
       type: "income",
       name: `ยอดขาย ${order.id} โต๊ะ ${order.tableNum}`,
       cat: "sales",
       amount: grandTotal,
       date: new Date().toISOString().split("T")[0],
     });
   
     state.cart = [];
     updateCartBadge();
     renderMenu();
     renderOrders();
   
     showToast("🎉 ส่งออเดอร์ " + order.id + " สำเร็จ!", "success");
   
     // Simulate cooking progress
     simulateOrderProgress(order.id);
   
     switchPage("orders");
   }
   
   function simulateOrderProgress(orderId) {
     setTimeout(() => {
       const o = state.orders.find(x => x.id === orderId);
       if (o) { o.status = "cooking"; renderOrders(); showToast("🍳 กำลังปรุง " + orderId, "info"); }
     }, 3000);
     setTimeout(() => {
       const o = state.orders.find(x => x.id === orderId);
       if (o) { o.status = "done"; renderOrders(); showToast("✅ " + orderId + " พร้อมเสิร์ฟ!", "success"); }
     }, 8000);
   }
   
   /* =============================================
      RENDER ORDERS
      ============================================= */
   function renderOrders() {
     const list = document.getElementById("ordersList");
     const stats = updateOrderStats();
   
     if (state.orders.length === 0) {
       list.innerHTML = `<div class="empty-state"><div class="empty-icon">📋</div><p>ยังไม่มีออเดอร์</p></div>`;
       return;
     }
   
     list.innerHTML = state.orders.map(order => {
       const statusLabel = { pending: "⏳ รอดำเนินการ", cooking: "🍳 กำลังปรุง", done: "✅ พร้อมเสิร์ฟ", paid: "💳 ชำระแล้ว" }[order.status];
       return `
         <div class="order-card" id="order-${order.id}">
           <div class="order-header">
             <div>
               <div class="order-id">${order.id}</div>
               <div class="order-time">🕐 ${order.time}</div>
             </div>
             <span class="order-status ${order.status}">${statusLabel}</span>
           </div>
           <div class="order-items-list">
             ${order.items.map(it => `<span class="order-item-chip">${it.emoji} ${it.name} ×${it.qty}</span>`).join("")}
           </div>
           ${order.note ? `<div style="font-size:0.82rem; color:var(--text3); margin-bottom:10px">📝 ${order.note}</div>` : ""}
           <div class="order-footer">
             <div>
               <div class="order-table">🪑 โต๊ะ ${order.tableNum} | 👥 ผู้ใหญ่ ${order.guests.adult} เด็ก ${order.guests.child}</div>
               <div class="order-total">฿${order.total.toLocaleString("th-TH")}</div>
             </div>
             <div class="order-actions">
               ${order.status !== "paid" ? `<button class="btn-sm green" onclick="updateOrderStatus('${order.id}')"><i class="fas fa-forward"></i> อัพเดท</button>` : ""}
               <button class="btn-sm" onclick="openOrderModal('${order.id}')"><i class="fas fa-eye"></i> ดู</button>
               <button class="btn-sm danger" onclick="deleteOrder('${order.id}')"><i class="fas fa-trash"></i></button>
             </div>
           </div>
         </div>
       `;
     }).join("");
   }
   
   function updateOrderStats() {
     const orders = state.orders;
     document.getElementById("stat-total-orders").textContent = orders.length;
     document.getElementById("stat-pending").textContent = orders.filter(o => o.status === "pending").length;
     document.getElementById("stat-cooking").textContent = orders.filter(o => o.status === "cooking").length;
     document.getElementById("stat-done").textContent = orders.filter(o => o.status === "done" || o.status === "paid").length;
   }
   
   function updateOrderStatus(id) {
     const order = state.orders.find(o => o.id === id);
     if (!order) return;
     const flow = { pending: "cooking", cooking: "done", done: "paid" };
     if (flow[order.status]) {
       order.status = flow[order.status];
       renderOrders();
       showToast("อัพเดทสถานะ " + id + " แล้ว", "info");
     }
   }
   
   function deleteOrder(id) {
     if (!confirm("ลบออเดอร์ " + id + "?")) return;
     state.orders = state.orders.filter(o => o.id !== id);
     renderOrders();
     showToast("ลบออเดอร์แล้ว", "info");
   }
   
   function clearAllOrders() {
     if (!confirm("ล้างออเดอร์ทั้งหมด?")) return;
     state.orders = [];
     renderOrders();
   }
   
   function openOrderModal(id) {
     const order = state.orders.find(o => o.id === id);
     if (!order) return;
     document.getElementById("modalContent").innerHTML = `
       <h3 style="font-family:var(--font-head); font-size:1.3rem; margin-bottom:16px">${order.id}</h3>
       <div style="display:flex; flex-direction:column; gap:10px">
         <div style="display:flex; justify-content:space-between"><span style="color:var(--text3)">โต๊ะ</span><strong>${order.tableNum}</strong></div>
         <div style="display:flex; justify-content:space-between"><span style="color:var(--text3)">เวลา</span><strong>${order.time}</strong></div>
         <div style="display:flex; justify-content:space-between"><span style="color:var(--text3)">สถานะ</span><strong>${order.status}</strong></div>
         <hr style="border-color:var(--border)" />
         <div><strong>รายการ:</strong></div>
         ${order.items.map(it => `<div style="display:flex; justify-content:space-between; padding:6px 0; border-bottom:1px solid var(--border)">
           <span>${it.emoji} ${it.name} ×${it.qty}</span>
           <span>${it.extra ? "฿" + (it.unitPrice * it.qty).toLocaleString() : "ฟรี"}</span>
         </div>`).join("")}
         <div style="display:flex; justify-content:space-between; padding-top:10px; font-weight:700; font-size:1.1rem">
           <span>ยอดรวม</span><span style="color:var(--gold)">฿${order.total.toLocaleString("th-TH")}</span>
         </div>
         ${order.note ? `<div style="color:var(--text3); font-size:0.85rem">📝 ${order.note}</div>` : ""}
       </div>
     `;
     document.getElementById("modalOverlay").classList.add("open");
   }
   
   function closeModal() {
     document.getElementById("modalOverlay").classList.remove("open");
   }
   
   function openMenuModal(id) {
     const item = MENU.find(m => m.id === id);
     if (!item) return;
     document.getElementById("modalContent").innerHTML = `
       <div style="text-align:center">
         <div style="font-size:5rem; margin-bottom:12px">${item.emoji}</div>
         <h3 style="font-family:var(--font-head); font-size:1.5rem">${item.name}</h3>
         <p style="color:var(--text3); margin-bottom:12px">${item.nameEn}</p>
         <div style="display:inline-block; padding:6px 18px; background:var(--gold-light); border-radius:50px; color:var(--gold); font-weight:700; font-size:1rem; margin-bottom:20px">
           ${item.extra ? "฿" + item.price.toLocaleString() + " / จาน" : "✨ รวมในบุฟเฟ่ต์ — ฟรีไม่อั้น"}
         </div>
         ${item.badge ? `<div style="margin-bottom:16px"><span style="padding:4px 14px; background:var(--gold); color:#fff; border-radius:50px; font-size:0.8rem; font-weight:700">${item.badge === "popular" ? "🔥 เมนูยอดนิยม" : item.badge === "new" ? "✨ เมนูใหม่" : "💎 Premium"}</span></div>` : ""}
         <button onclick="addToCart(${item.id}); closeModal();" style="padding:12px 32px; background:linear-gradient(135deg,var(--gold),var(--gold2)); color:#fff; border:none; border-radius:50px; font-size:1rem; font-weight:700; font-family:var(--font-body)">
           <i class="fas fa-plus"></i> เพิ่มในตะกร้า
         </button>
       </div>
     `;
     document.getElementById("modalOverlay").classList.add("open");
   }
   
   /* =============================================
      FINANCE
      ============================================= */
   function selectTxType(type) {
     state.txType = type;
     document.querySelectorAll(".tx-type-btn").forEach(b => b.classList.remove("active"));
     document.querySelector(`.tx-type-btn[data-type="${type}"]`).classList.add("active");
   
     // Update category options
     const cat = document.getElementById("txCat");
     if (type === "income") {
       cat.innerHTML = `<option value="sales">ยอดขาย</option><option value="other">รายรับอื่นๆ</option>`;
     } else {
       cat.innerHTML = `<option value="food">วัตถุดิบอาหาร</option><option value="staff">ค่าแรง</option><option value="utility">ค่าสาธารณูปโภค</option><option value="equipment">อุปกรณ์</option><option value="other">อื่นๆ</option>`;
     }
   }
   
   function addTransaction() {
     const name = document.getElementById("txName").value.trim();
     const amount = parseFloat(document.getElementById("txAmount").value);
     const cat = document.getElementById("txCat").value;
     const date = document.getElementById("txDate").value;
   
     if (!name) { showToast("กรุณาใส่ชื่อรายการ", "error"); return; }
     if (!amount || amount <= 0) { showToast("กรุณาใส่จำนวนเงินที่ถูกต้อง", "error"); return; }
     if (!date) { showToast("กรุณาเลือกวันที่", "error"); return; }
   
     state.transactions.unshift({ id: "TX-" + Date.now(), type: state.txType, name, cat, amount, date });
     renderFinance();
     showToast("✅ เพิ่มรายการแล้ว", "success");
     document.getElementById("txName").value = "";
     document.getElementById("txAmount").value = "";
   }
   
   function deleteTransaction(id) {
     state.transactions = state.transactions.filter(t => t.id !== id);
     renderFinance();
   }
   
   function getFilteredTx() {
     const filter = document.getElementById("financeFilter").value;
     const now = new Date();
     return state.transactions.filter(tx => {
       const txDate = new Date(tx.date);
       if (filter === "today") return tx.date === now.toISOString().split("T")[0];
       if (filter === "week") return (now - txDate) <= 7 * 86400000;
       if (filter === "month") return txDate.getMonth() === now.getMonth() && txDate.getFullYear() === now.getFullYear();
       return true;
     });
   }
   
   function renderFinance() {
     const txs = getFilteredTx();
     const income = txs.filter(t => t.type === "income").reduce((s, t) => s + t.amount, 0);
     const expense = txs.filter(t => t.type === "expense").reduce((s, t) => s + t.amount, 0);
     const profit = income - expense;
     const customers = state.orders.filter(o => {
       const today = new Date().toISOString().split("T")[0];
       return o.time; // simplify: count all
     }).reduce((s, o) => s + (o.guests.adult + o.guests.child + o.guests.student), 0);
   
     document.getElementById("kpi-income").textContent = "฿" + income.toLocaleString("th-TH");
     document.getElementById("kpi-expense").textContent = "฿" + expense.toLocaleString("th-TH");
     document.getElementById("kpi-profit").textContent = "฿" + profit.toLocaleString("th-TH");
     document.getElementById("kpi-profit").style.color = profit >= 0 ? "var(--green)" : "var(--red)";
     document.getElementById("kpi-customers").textContent = customers;
   
     renderTxList(txs);
     renderCharts(txs);
   }
   
   function renderTxList(txs) {
     const list = document.getElementById("txList");
     const catEmoji = { sales: "💰", food: "🥩", staff: "👷", utility: "💡", equipment: "🔧", other: "📦" };
     if (txs.length === 0) {
       list.innerHTML = `<div style="text-align:center; padding:30px; color:var(--text3)">ไม่มีรายการในช่วงเวลานี้</div>`;
       return;
     }
     list.innerHTML = txs.slice(0, 30).map(tx => `
       <div class="tx-item">
         <div class="tx-icon">${catEmoji[tx.cat] || "📋"}</div>
         <div class="tx-info">
           <div class="tx-name">${tx.name}</div>
           <div class="tx-meta">${tx.cat} · ${tx.date}</div>
         </div>
         <div class="tx-amount ${tx.type}">${tx.type === "income" ? "+" : "−"}฿${tx.amount.toLocaleString("th-TH")}</div>
         <button class="tx-del-btn" onclick="deleteTransaction('${tx.id}')"><i class="fas fa-trash"></i></button>
       </div>
     `).join("");
   }
   
   /* =============================================
      CHARTS (Canvas 2D — no library)
      ============================================= */
   let barChart = null, donutChart = null;
   
   function renderCharts(txs) {
     renderBarChart(txs);
     renderDonutChart(txs);
   }
   
   function renderBarChart(txs) {
     const canvas = document.getElementById("financeChart");
     if (!canvas) return;
     const ctx = canvas.getContext("2d");
     const dpr = window.devicePixelRatio || 1;
   
     // Get last 7 days
     const days = [];
     for (let i = 6; i >= 0; i--) {
       const d = new Date();
       d.setDate(d.getDate() - i);
       days.push(d.toISOString().split("T")[0]);
     }
     const incomes = days.map(d => txs.filter(t => t.date === d && t.type === "income").reduce((s, t) => s + t.amount, 0));
     const expenses = days.map(d => txs.filter(t => t.date === d && t.type === "expense").reduce((s, t) => s + t.amount, 0));
     const maxVal = Math.max(...incomes, ...expenses, 1);
     const labels = days.map(d => { const dt = new Date(d); return `${dt.getDate()}/${dt.getMonth()+1}`; });
   
     const w = canvas.offsetWidth; const h = canvas.offsetHeight || 280;
     canvas.width = w * dpr; canvas.height = h * dpr; ctx.scale(dpr, dpr);
   
     const pad = { top: 20, right: 20, bottom: 40, left: 60 };
     const chartW = w - pad.left - pad.right;
     const chartH = h - pad.top - pad.bottom;
     const barW = (chartW / days.length) * 0.35;
     const groupW = chartW / days.length;
   
     ctx.clearRect(0, 0, w, h);
   
     // Grid
     ctx.strokeStyle = "rgba(0,0,0,0.06)"; ctx.lineWidth = 1;
     for (let i = 0; i <= 5; i++) {
       const y = pad.top + chartH - (i / 5) * chartH;
       ctx.beginPath(); ctx.moveTo(pad.left, y); ctx.lineTo(pad.left + chartW, y); ctx.stroke();
       ctx.fillStyle = "rgba(0,0,0,0.35)"; ctx.font = "11px Sarabun"; ctx.textAlign = "right";
       ctx.fillText(Math.round(maxVal * i / 5).toLocaleString(), pad.left - 6, y + 4);
     }
   
     // Bars
     days.forEach((d, i) => {
       const x = pad.left + i * groupW + (groupW - barW * 2.2) / 2;
       const inH = (incomes[i] / maxVal) * chartH;
       const exH = (expenses[i] / maxVal) * chartH;
   
       // Income bar
       const ig = ctx.createLinearGradient(0, pad.top + chartH - inH, 0, pad.top + chartH);
       ig.addColorStop(0, "#27ae60"); ig.addColorStop(1, "#2ecc71");
       ctx.fillStyle = ig;
       ctx.beginPath();
       ctx.roundRect(x, pad.top + chartH - inH, barW, inH, [4, 4, 0, 0]);
       ctx.fill();
   
       // Expense bar
       const eg = ctx.createLinearGradient(0, pad.top + chartH - exH, 0, pad.top + chartH);
       eg.addColorStop(0, "#c0392b"); eg.addColorStop(1, "#e74c3c");
       ctx.fillStyle = eg;
       ctx.beginPath();
       ctx.roundRect(x + barW + 4, pad.top + chartH - exH, barW, exH, [4, 4, 0, 0]);
       ctx.fill();
   
       // Label
       ctx.fillStyle = "rgba(0,0,0,0.5)"; ctx.font = "11px Sarabun"; ctx.textAlign = "center";
       ctx.fillText(labels[i], x + barW, pad.top + chartH + 16);
     });
   
     // Legend
     ctx.fillStyle = "#27ae60"; ctx.fillRect(pad.left, h - 14, 12, 12);
     ctx.fillStyle = "rgba(0,0,0,0.5)"; ctx.font = "11px Sarabun"; ctx.textAlign = "left";
     ctx.fillText("รายรับ", pad.left + 16, h - 4);
     ctx.fillStyle = "#c0392b"; ctx.fillRect(pad.left + 70, h - 14, 12, 12);
     ctx.fillStyle = "rgba(0,0,0,0.5)"; ctx.fillText("รายจ่าย", pad.left + 86, h - 4);
   }
   
   function renderDonutChart(txs) {
     const canvas = document.getElementById("donutChart");
     if (!canvas) return;
     const ctx = canvas.getContext("2d");
     const dpr = window.devicePixelRatio || 1;
     const w = canvas.offsetWidth; const h = canvas.offsetHeight || 280;
     canvas.width = w * dpr; canvas.height = h * dpr; ctx.scale(dpr, dpr);
     ctx.clearRect(0, 0, w, h);
   
     const cats = { food: 0, staff: 0, utility: 0, equipment: 0, other: 0 };
     txs.filter(t => t.type === "expense").forEach(t => { cats[t.cat] = (cats[t.cat] || 0) + t.amount; });
     const entries = Object.entries(cats).filter(([, v]) => v > 0);
     const total = entries.reduce((s, [, v]) => s + v, 0);
   
     if (total === 0) {
       ctx.fillStyle = "rgba(0,0,0,0.25)"; ctx.font = "14px Sarabun"; ctx.textAlign = "center";
       ctx.fillText("ยังไม่มีรายจ่าย", w / 2, h / 2);
       return;
     }
   
     const colors = ["#e74c3c", "#e67e22", "#f39c12", "#9b59b6", "#3498db"];
     const labels = { food: "อาหาร", staff: "ค่าแรง", utility: "สาธารณูปโภค", equipment: "อุปกรณ์", other: "อื่นๆ" };
     const cx = w / 2, cy = h * 0.45, r = Math.min(w, h) * 0.28, ir = r * 0.55;
     let start = -Math.PI / 2;
   
     entries.forEach(([key, val], i) => {
       const angle = (val / total) * Math.PI * 2;
       ctx.beginPath();
       ctx.moveTo(cx, cy);
       ctx.arc(cx, cy, r, start, start + angle);
       ctx.closePath();
       ctx.fillStyle = colors[i % colors.length];
       ctx.fill();
       ctx.strokeStyle = "#fff"; ctx.lineWidth = 2; ctx.stroke();
   
       // Label
       const mid = start + angle / 2;
       const lx = cx + (r + 18) * Math.cos(mid);
       const ly = cy + (r + 18) * Math.sin(mid);
       ctx.fillStyle = "rgba(0,0,0,0.5)"; ctx.font = "11px Sarabun"; ctx.textAlign = lx > cx ? "left" : "right";
       ctx.fillText(labels[key] || key, lx, ly);
   
       start += angle;
     });
   
     // Donut hole
     ctx.beginPath(); ctx.arc(cx, cy, ir, 0, Math.PI * 2);
     ctx.fillStyle = "#fff"; ctx.fill();
   
     // Center text
     ctx.fillStyle = "rgba(0,0,0,0.5)"; ctx.font = "bold 12px Sarabun"; ctx.textAlign = "center";
     ctx.fillText("รายจ่าย", cx, cy - 6);
     ctx.font = "bold 13px Sarabun"; ctx.fillStyle = "#c0392b";
     ctx.fillText("฿" + total.toLocaleString("th-TH"), cx, cy + 12);
   }
   
   /* =============================================
      TOAST
      ============================================= */
   function showToast(msg, type = "info") {
     const container = document.getElementById("toastContainer");
     const toast = document.createElement("div");
     toast.className = `toast ${type}`;
     const icons = { success: "✅", error: "❌", info: "ℹ️" };
     toast.innerHTML = `<span>${icons[type] || "ℹ️"}</span><span>${msg}</span>`;
     container.appendChild(toast);
     setTimeout(() => {
       toast.classList.add("out");
       setTimeout(() => toast.remove(), 300);
     }, 3000);
   }
   
   /* =============================================
      DEMO DATA
      ============================================= */
   function seedDemoData() {
     const today = new Date().toISOString().split("T")[0];
     const yesterday = new Date(Date.now() - 86400000).toISOString().split("T")[0];
   
     state.transactions = [
       { id: "TX-001", type: "income", name: "ยอดขายมื้อเที่ยง", cat: "sales", amount: 15800, date: today },
       { id: "TX-002", type: "income", name: "ยอดขายมื้อเย็น", cat: "sales", amount: 22600, date: today },
       { id: "TX-003", type: "expense", name: "ซื้อวัตถุดิบกุ้ง", cat: "food", amount: 4200, date: today },
       { id: "TX-004", type: "expense", name: "ค่าแก๊ส", cat: "utility", amount: 800, date: today },
       { id: "TX-005", type: "income", name: "ยอดขายมื้อเที่ยง", cat: "sales", amount: 18200, date: yesterday },
       { id: "TX-006", type: "expense", name: "ค่าจ้างพนักงาน", cat: "staff", amount: 6000, date: yesterday },
       { id: "TX-007", type: "expense", name: "วัตถุดิบเนื้อวากิว", cat: "food", amount: 8500, date: yesterday },
     ];
   
     // Fill 7-day history
     for (let i = 2; i <= 6; i++) {
       const d = new Date(Date.now() - i * 86400000).toISOString().split("T")[0];
       state.transactions.push({ id: "TX-H" + i + "I", type: "income", name: "ยอดขาย", cat: "sales", amount: Math.round((12000 + Math.random() * 15000) / 100) * 100, date: d });
       state.transactions.push({ id: "TX-H" + i + "E", type: "expense", name: "ต้นทุน", cat: "food", amount: Math.round((3000 + Math.random() * 5000) / 100) * 100, date: d });
     }
   }
   
   /* =============================================
      WINDOW RESIZE — REDRAW CHARTS
      ============================================= */
   window.addEventListener("resize", () => {
     if (document.getElementById("page-finance").classList.contains("active")) {
       renderFinance();
     }
   });
   
   console.log(`%c🍽️ ROYAL BUFFET SYSTEM%c\nLoaded & Ready!`, "color:#c9922a; font-size:1.2rem; font-weight:bold;", "color:#7a5c3e;");