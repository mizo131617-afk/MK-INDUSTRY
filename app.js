// MK-INDUSTRY frontend starter. Checkout is intentionally disabled until a secure backend is connected.
const products = [
  {id:"clinic",name:"Clinic Card",category:"Essentials",price:5,description:"A clinic card product. Confirm the school's requirements before use.",art:"✚",tag:"ESSENTIAL",stock:true,options:[{label:"Standard",price:5}]},
  {id:"mystery",name:"Mystery Sweet Box",category:"Treats",price:20,description:"A surprise selection of sweets. The contents may be worth more or less than AED 20.",art:"🎁",tag:"SURPRISE PICK",stock:true,options:[{label:"One mystery box",price:20}]},
  {id:"elevator",name:"Elevator Pass",category:"Access",price:35.5,description:"Access request product only. One-elevator or all-elevators options require school authorization.",art:"⇧",tag:"AUTHORIZATION REQUIRED",stock:true,options:[{label:"One elevator · 1 week",price:35.5},{label:"One elevator · 2 weeks",price:75},{label:"One elevator · 1 month",price:120},{label:"One elevator · Buy / keep",price:250},{label:"All elevators · 1 week",price:35.5},{label:"All elevators · 2 weeks",price:75},{label:"All elevators · 1 month",price:120},{label:"All elevators · Buy / keep",price:250}]},
  {id:"vip",name:"VIP Pass",category:"Access",price:315,description:"Separate from the Elevator Pass. Intended for school-door access only if formally approved by the school.",art:"✦",tag:"AUTHORIZATION REQUIRED",stock:true,options:[{label:"VIP Pass · Standard AED 350 (10% discount)",price:315}]}
];
const cart = [];
let activeCategory = "All";
let searchTerm = "";
const money = value => `AED ${Number(value).toFixed(2)}`;
const productGrid = document.getElementById("productGrid");
const cartDrawer = document.getElementById("cartDrawer");
const backdrop = document.getElementById("drawerBackdrop");

function renderProducts(){
  const shown = products.filter(p => (activeCategory==="All" || p.category===activeCategory) &&
    (p.name.toLowerCase().includes(searchTerm) || p.description.toLowerCase().includes(searchTerm)));
  document.getElementById("productCount").textContent = shown.length;
  document.getElementById("emptyState").classList.toggle("hidden",shown.length!==0);
  productGrid.innerHTML = shown.map(p => `
    <article class="product-card">
      <div class="product-visual ${p.category.toLowerCase()}">
        <span class="product-tag">${p.tag}</span><span class="stock-tag ${p.stock?"":"out"}">${p.stock?"● AVAILABLE":"● OUT OF STOCK"}</span>
        <span class="visual-orbit"></span><span class="product-art" aria-hidden="true">${p.art}</span>
      </div>
      <div class="product-info">
        <div class="product-category">${p.category}</div><h3>${p.name}</h3>
        <p>${p.description}</p>
        ${p.options.length>1 ? `<select class="product-option" aria-label="Choose ${p.name} option" id="option-${p.id}">${p.options.map((o,i)=>`<option value="${i}">${o.label} — ${money(o.price)}</option>`).join("")}</select>` : ""}
        <div class="product-bottom"><div class="price">${money(p.price)} <small>${p.options.length>1?"from":""}</small></div>
          <button class="add-button" data-add="${p.id}" aria-label="Add ${p.name} to cart" ${p.stock?"":"disabled"}>+</button></div>
      </div>
    </article>`).join("");
  productGrid.querySelectorAll("[data-add]").forEach(btn=>btn.addEventListener("click",()=>addToCart(btn.dataset.add)));
}
function addToCart(id){
  const p=products.find(x=>x.id===id); if(!p || !p.stock)return;
  const selector=document.getElementById(`option-${id}`);
  const option=p.options[selector?Number(selector.value):0];
  const key=`${id}:${option.label}`;
  const existing=cart.find(x=>x.key===key);
  if(existing) existing.qty++;
  else cart.push({key,id,name:p.name,option:option.label,price:option.price,qty:1});
  renderCart(); openCart();
}
function totals(){
  const subtotal=cart.reduce((sum,item)=>sum+item.price*item.qty,0);
  const rate=Number(document.getElementById("membershipSelect").value);
  const discount=subtotal*rate/100;
  return {subtotal,discount,total:subtotal-discount};
}
function renderCart(){
  const count=cart.reduce((s,i)=>s+i.qty,0);
  document.getElementById("cartCount").textContent=count;
  const host=document.getElementById("cartItems");
  if(!cart.length) host.innerHTML=`<div class="cart-empty"><span>▢</span><h3>Your cart is empty</h3><p>Add something you like and it will appear here.</p></div>`;
  else host.innerHTML=cart.map(item=>`<div class="cart-row"><div><h4>${item.name}</h4><small>${item.option}</small><div class="qty-controls"><button data-qty="${item.key}" data-delta="-1" aria-label="Decrease quantity">−</button><b>${item.qty}</b><button data-qty="${item.key}" data-delta="1" aria-label="Increase quantity">+</button><button class="remove" data-remove="${item.key}">Remove</button></div></div><div class="cart-row-price">${money(item.price*item.qty)}</div></div>`).join("");
  host.querySelectorAll("[data-qty]").forEach(b=>b.addEventListener("click",()=>changeQty(b.dataset.qty,Number(b.dataset.delta))));
  host.querySelectorAll("[data-remove]").forEach(b=>b.addEventListener("click",()=>{const i=cart.findIndex(x=>x.key===b.dataset.remove);if(i>=0)cart.splice(i,1);renderCart()}));
  const t=totals();
  document.getElementById("cartSubtotal").textContent=money(t.subtotal);
  document.getElementById("cartDiscount").textContent=`− ${money(t.discount)}`;
  document.getElementById("cartTotal").textContent=money(t.total);
  document.getElementById("checkoutButton").disabled=!cart.length;
}
function changeQty(key,delta){const item=cart.find(x=>x.key===key);if(!item)return;item.qty+=delta;if(item.qty<=0)cart.splice(cart.indexOf(item),1);renderCart()}
function openCart(){cartDrawer.classList.add("open");backdrop.classList.add("open");cartDrawer.setAttribute("aria-hidden","false");document.body.style.overflow="hidden"}
function closeCart(){cartDrawer.classList.remove("open");backdrop.classList.remove("open");cartDrawer.setAttribute("aria-hidden","true");document.body.style.overflow=""}

document.getElementById("categoryFilters").addEventListener("click",e=>{
  const btn=e.target.closest("[data-category]");if(!btn)return;
  activeCategory=btn.dataset.category;
  document.querySelectorAll(".filter-chip").forEach(x=>x.classList.toggle("active",x===btn));
  renderProducts();
});
document.getElementById("searchInput").addEventListener("input",e=>{searchTerm=e.target.value.trim().toLowerCase();renderProducts()});
document.getElementById("openCart").addEventListener("click",openCart);
document.getElementById("closeCart").addEventListener("click",closeCart);
backdrop.addEventListener("click",closeCart);
document.getElementById("membershipSelect").addEventListener("change",renderCart);
document.getElementById("checkoutButton").addEventListener("click",()=>document.getElementById("checkoutDialog").showModal());
document.querySelector(".dialog-close").addEventListener("click",()=>document.getElementById("checkoutDialog").close());
document.querySelector(".dialog-ok").addEventListener("click",()=>document.getElementById("checkoutDialog").close());
document.getElementById("mobileMenu").addEventListener("click",()=>{
  const nav=document.getElementById("navLinks");const opened=nav.classList.toggle("open");
  document.getElementById("mobileMenu").setAttribute("aria-expanded",String(opened));
});
document.querySelectorAll("#navLinks a").forEach(a=>a.addEventListener("click",()=>document.getElementById("navLinks").classList.remove("open")));
document.getElementById("year").textContent=new Date().getFullYear();
renderProducts();renderCart();
