console.log("JS NYALA 🔥");
/* ================= DATA ================= */
const data = [
  {
    name: "Kopi Aceh",
    price: 15000,
    img: "https://picsum.photos/200?1",
    desc: "Kopi khas Aceh",
  },
  {
    name: "Mie Aceh",
    price: 25000,
    img: "https://picsum.photos/200?2",
    desc: "Mie rempah",
  },
  {
    name: "Teh Tarik",
    price: 12000,
    img: "https://picsum.photos/200?3",
    desc: "Minuman creamy",
  },
  {
    name: "Roti Bakar",
    price: 12000,
    img: "https://picsum.photos/200?4",
    desc: "Roti lumer",
  },
  {
    name: "Kaos Lokal",
    price: 75000,
    img: "https://picsum.photos/200?5",
    desc: "Kaos distro",
  },
  {
    name: "Hoodie",
    price: 120000,
    img: "https://picsum.photos/200?6",
    desc: "Hoodie keren",
  }
];

/* ================= CART ================= */
let cart = [];

/* FORMAT RUPIAH */
function rupiah(n){
  return "Rp " + n.toLocaleString("id-ID");
}

function toggleCart(){
  document.getElementById("cartPanel").classList.toggle("show");
  document.getElementById("overlay").classList.toggle("show");
}

/* ================= RENDER PRODUK ================= */
function render(){
  const rows = [
    document.getElementById("row1"),
    document.getElementById("row2"),
    document.getElementById("row3"),
    document.getElementById("row4"),
  ];

  // reset dulu
  rows.forEach(r => r.innerHTML = "");

  data.forEach((item, i) => {
    let card = `
      <div class="card">
        <img src="${item.img}">
        <h4>${item.name}</h4>
        <p>${rupiah(item.price)}</p>
        <button onclick="addCart(${i})">Tambah</button>
      </div>
    `;

    rows[i % 4].innerHTML += card;
  });
}

/* ================= CART FUNCTION ================= */
function addCart(i){
  let item = data[i];
  let found = cart.find(c => c.name === item.name);

  if(found){
    found.qty += 1;
  } else {
    cart.push({...item, qty:1});
  }

  updateCart();
}

function updateCart(){
  let html = "";
  let total = 0;

  cart.forEach((item, i)=>{
    total += item.price * item.qty;

    html += `
      <div class="cart-item">
        <div>
          <b>${item.name}</b>
          <p>${rupiah(item.price)}</p>
        </div>

        <div class="qty">
          <button onclick="minusItem(${i})">-</button>
          <span>${item.qty}</span>
          <button onclick="plusItem(${i})">+</button>
        </div>

        <div>
          ${rupiah(item.price * item.qty)}
          <button onclick="removeItem(${i})">❌</button>
        </div>
      </div>
    `;
  });

  document.getElementById("cartItems").innerHTML = html;
  document.getElementById("cartCount").innerText = cart.length;
  document.getElementById("total").innerText = "Total: " + rupiah(total);
}
/* ================= DETAIL MODAL ================= */
function detail(i){
  document.getElementById("modalTitle").innerText = data[i].name;
  document.getElementById("modalDesc").innerText = data[i].desc;
  document.getElementById("modal").style.display = "flex";
}

function closeModal(){
  document.getElementById("modal").style.display = "none";
}

/* ================= CHECKOUT ================= */
function checkout(){
  if(cart.length === 0){
    alert("Keranjang kosong 😅");
    return;
  }

  let text = "Halo, saya mau pesan:\n";
  let total = 0;

  cart.forEach(item=>{
    total += item.price * item.qty;
    text += `- ${item.name} x${item.qty}\n`;
  });

  text += "\nTotal: " + rupiah(total);

  window.open("https://wa.me/628123456789?text=" + encodeURIComponent(text));
}

/* ================= NAV & UI ================= */
function go(id){
  document.getElementById(id).scrollIntoView();
}

function toggleMenu(){
  document.getElementById("navMenu").classList.toggle("show");
}

function toggleSidebar(){
  const sidebar = document.getElementById("sidebar");
  const main = document.querySelector(".main");

  sidebar.classList.toggle("show");
  main.classList.toggle("full");
}

function join(){
  alert("Coming Soon 🚀");
}

function cs(){
  window.open("https://wa.me/628123456789");
}


window.addEventListener("scroll", () => {
  document.querySelectorAll(".reveal").forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      el.classList.add("show");
    }
  });
});


function plusItem(i){
  cart[i].qty++;
  updateCart();
}

function minusItem(i){
  if(cart[i].qty > 1){
    cart[i].qty--;
  } else {
    cart.splice(i,1);
  }
  updateCart();
}

function removeItem(i){
  cart.splice(i,1);
  updateCart();
}

/* ================= INIT ================= */
document.addEventListener("DOMContentLoaded", render);
