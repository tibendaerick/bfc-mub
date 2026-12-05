/* BFC - Best Fried Chicken, Mubende. Edit CONFIG and the menu lists below. */
const CONFIG = {
  shop: "Best Fried Chicken - Mubende",
  whatsapp: "256786436373",   // TODO: replace with the team's order number (format 2567XXXXXXXX, no + or spaces)
  deliveryFee: 3000,          // UGX, delivery inside Mubende town. Change when agreed. Pickup is free.
  freeSodaFrom: 30000,        // UGX food total that earns a free soda (set 0 to switch off)
  openHour: 7, closeHour: 22
};
const DISHES = [
  {id:"d1", name:"Fish & Sauce", desc:"Crunchy fish with heavy spiced sauce.", price:15000},
  {id:"d2", name:"Crunchy Duo Meal", desc:"2 pcs fried chicken, fries, bread and a small Pepsi.", price:20000},
  {id:"d3", name:"Single Best Meal", desc:"4 pcs boneless chicken strips, small fries and bread.", price:10000},
  {id:"d4", name:"Small Group Meal", desc:"4 pcs wings, fries and bread, so tasty.", price:12000},
  {id:"d5", name:"Mubende Family Feast", desc:"4 pcs fried chicken, large fries, 2 buns and 2 small Pepsis.", price:30000},
  {id:"d6", name:"Mubende Giant Box", desc:"8 pcs fried chicken, large fries, 4 buns and a large Pepsi.", price:65000}
];
const ADDONS = [
  {id:"a1", name:"Extra Bread", price:1000},
  {id:"a2", name:"Extra Fries", price:2000},
  {id:"a3", name:"Pepsi", price:2000}
];
/* LATER (do not forget): combo builder, promo codes, loyalty points, customer reviews,
   real food photos (replace the .ph placeholders), order tracking, online payment. */

const ALL = [...DISHES, ...ADDONS];
const cart = {};
const $ = id => document.getElementById(id);
const fmt = n => "UGX " + n.toLocaleString("en-US");
const minOrder = Math.min(...DISHES.map(d => d.price));

function card(item, isDish){
  const el = document.createElement("article");
  el.className = "card";
  el.innerHTML = (isDish ? '<div class="ph">Photo here</div>' : '') +
    '<div class="in"><h3></h3>' + (isDish ? '<p></p>' : '') +
    '<div class="row"><span class="price"></span><div class="qty">' +
    '<button type="button" aria-label="Remove one">-</button><output>0</output>' +
    '<button type="button" class="plus" aria-label="Add one">+</button></div></div></div>';
  el.querySelector("h3").textContent = item.name;
  if(isDish) el.querySelector("p").textContent = item.desc;
  el.querySelector(".price").textContent = fmt(item.price);
  const [minus, plus] = el.querySelectorAll("button");
  const out = el.querySelector("output");
  minus.onclick = () => change(item.id, -1, out);
  plus.onclick = () => change(item.id, 1, out);
  return el;
}
DISHES.forEach(d => $("dishes").appendChild(card(d, true)));
ADDONS.forEach(a => $("addons").appendChild(card(a, false)));

function change(id, d, out){
  cart[id] = Math.max(0, (cart[id] || 0) + d);
  out.textContent = cart[id];
  update();
}
function totals(){
  let food = 0, dishes = 0;
  ALL.forEach(i => { const q = cart[i.id] || 0; food += q * i.price; if(i.id[0] === "d") dishes += q; });
  const delivery = document.querySelector('input[name="mode"]:checked').value === "delivery";
  const fee = delivery && food > 0 ? CONFIG.deliveryFee : 0;
  return {food, dishes, delivery, fee, total: food + fee};
}
function update(){
  const t = totals(), box = $("summary");
  box.innerHTML = "";
  if(!t.food){ box.innerHTML = '<p class="empty">Your order is empty. Pick a meal above.</p>'; }
  else {
    ALL.forEach(i => { const q = cart[i.id]; if(q) line(box, q + " x " + i.name, fmt(q * i.price)); });
    if(t.fee) line(box, "Delivery (Mubende town)", fmt(t.fee));
    if(CONFIG.freeSodaFrom && t.food >= CONFIG.freeSodaFrom) line(box, "Free soda with this order", "FREE");
    line(box, "Total", fmt(t.total), "tot");
  }
  $("addrBox").hidden = !t.delivery;
  const bar = $("bar");
  bar.hidden = !t.food;
  $("barText").textContent = t.food ? fmt(t.total) : "";
}
function line(box, a, b, cls){
  const d = document.createElement("div");
  d.className = "line " + (cls || "");
  d.innerHTML = "<span></span><span></span>";
  d.children[0].textContent = a; d.children[1].textContent = b;
  box.appendChild(d);
}
document.querySelectorAll('input[name="mode"]').forEach(r => r.onchange = update);

function openNote(){
  const n = new Date(), h = n.getHours() + n.getMinutes() / 60;
  $("openNote").textContent = (h >= CONFIG.openHour && h < CONFIG.closeHour)
    ? "We are open now until 10:00 pm."
    : "We are closed now. Orders sent now will be answered when we open at 7:00 am.";
}
openNote();

function code(len, chars){ let s = ""; for(let i = 0; i < len; i++) s += chars[Math.floor(Math.random() * chars.length)]; return s; }

$("form").addEventListener("submit", e => {
  e.preventDefault();
  const t = totals(), err = $("err");
  const name = $("name").value.trim(), phone = $("phone").value.replace(/[\s-]/g, "");
  const area = $("area").value.trim(), landmark = $("landmark").value.trim();
  if(t.dishes < 1) return err.textContent = "Choose at least one meal. Add-ons cannot be ordered alone.";
  if(t.food < minOrder) return err.textContent = "The smallest order is " + fmt(minOrder) + ".";
  if(name.length < 2) return err.textContent = "Please type your name.";
  if(!/^(\+?256|0)\d{9}$/.test(phone)) return err.textContent = "Please type a correct phone number, like 0771234567.";
  if(t.delivery && (!area || !landmark)) return err.textContent = "Please add your area and a landmark so the rider can find you.";
  err.textContent = "";
  const d = new Date(), orderId = "BFC-" + String(d.getMonth() + 1).padStart(2, "0") + String(d.getDate()).padStart(2, "0") + "-" + code(4, "ABCDEFGHJKMNPQRSTUVWXYZ23456789");
  const pin = code(4, "0123456789");
  const pay = document.querySelector('input[name="pay"]:checked').value;
  const items = ALL.filter(i => cart[i.id]).map(i => "- " + cart[i.id] + " x " + i.name + " = " + fmt(cart[i.id] * i.price)).join("\n");
  const msg = [
    "*NEW ORDER - " + CONFIG.shop + "*",
    "Order ID: " + orderId,
    "Delivery code: " + pin + " (customer gives this to the rider on arrival)",
    "Time: " + d.toLocaleString("en-GB"),
    "",
    "*Customer*", "Name: " + name, "Phone: " + phone,
    "",
    "*Items*", items,
    t.fee ? "Delivery fee: " + fmt(t.fee) : "",
    (CONFIG.freeSodaFrom && t.food >= CONFIG.freeSodaFrom) ? "Free soda included" : "",
    "*TOTAL: " + fmt(t.total) + "*",
    "",
    "*Method:* " + (t.delivery ? "DELIVERY" : "PICKUP at shop (Behind Taxi Park)"),
    t.delivery ? "Area: " + area + "\nLandmark: " + landmark : "",
    "*Payment:* " + pay,
    $("notes").value.trim() ? "Note: " + $("notes").value.trim() : "",
    "",
    "Please confirm my order. Thank you."
  ].filter((l, i, a) => l !== "" || (a[i - 1] !== "" && i)).join("\n");
  window.open("https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(msg), "_blank");
});
update();