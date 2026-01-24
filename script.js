let navBar = document.querySelector('.navBar')
document.addEventListener("scroll", () =>{
    let position = document.documentElement.scrollTop
    if(position > 0){
        navBar.classList.add("navScroll");
    }
    else navBar.classList.remove('navScroll')
})

let menuIcon = document.querySelector(".menu-icon");
let ulContainer = document.querySelector(".ulContainer");
let sideClose = document.getElementById("sideClose")
menuIcon.addEventListener("click", function(){
    ulContainer.classList.add("sideNav");
    sideClose.addEventListener("click", function(){
        ulContainer.classList.remove("sideNav")
    })
})

let totalBillArr = [];
let shoppingItemSection = document.querySelector(".shoping-item-section");
let shop = document.getElementById("shop");
let mainSection = document.querySelector(".mainSection");
let functionality = document.querySelector(".functionality");
let featureTitle = document.querySelectorAll(".featureTitle");
let featurePrd = document.querySelectorAll(".featurePrd");
let featureP = document.querySelectorAll(".feature-p");
let repair = document.querySelector(".repair");
let smBanner = document.querySelector(".sm-banner");
let seasonal = document.querySelector(".seasonal");
let newLetter = document.querySelector(".newLetter");

let home = document.getElementById("home")

let main = document.getElementById("main")
let HeaderStyle = document.querySelectorAll(".header-style")
let blogSection = document.querySelector(".blogSection");

let aboutHead = document.querySelector(".aboutHead");
let aboutApp = document.querySelector(".about-App");

let getinTouch = document.querySelector(".getinTouch");
let formSection = document.querySelector(".formSection");
let ShoppingFeaturePrd = document.querySelector(".Shopping-feature-product");

let additemSection = document.querySelector(".additemSection");
let cartBillSection = document.querySelector(".cartBillSection");
HeaderStyle.forEach(header => {
    header.addEventListener("click", () => {
        HeaderStyle.forEach(item => item.classList.remove("header_Active"))
        header.classList.add("header_Active")
        window.scrollTo(0,0)
        if(header.id === "shop"){
            ulContainer.classList.remove("sideNav");
            let shopSection = document.querySelector(".sectionShop");
            if (shopSection) {
              shopSection.remove();
            }
            shopSection = document.createElement("section");
            shopSection.className = "sectionShop";
            shopSection.innerHTML = `
                <h2 class="shope-header-title"># Super Offers Trends Deals</h2>
                <p class="shope-header-title shop-rainbow-container">
                    <span style="color: rgb(255, 0, 0)">S</span><span style="color: rgb(255, 128, 0)">a</span><span style="color: rgb(255, 191, 0)">v</span><span style="color: rgb(128, 191, 0)">e</span>
                    <span style="color: rgb(0, 255, 255)">M</span><span style="color: rgb(0, 128, 255)">o</span><span style="color: rgb(128, 0, 255)">r</span><span style="color: rgb(255, 191, 255)">e</span>
                    <span style="color: rgb(255, 128, 0)">W</span><span style="color: rgb(255, 191, 0)">i</span><span style="color: rgb(128, 255, 0)">t</span><span style="color: rgb(0, 255, 64)">h</span>
                    <span style="color: rgb(0, 128, 255)">C</span><span style="color: rgb(128, 0, 255)">o</span><span style="color: rgb(255, 0, 255);">u</span><span style="color: rgb(255, 0, 0);">p</span><span style="color: rgb(255, 128, 0);">o</span><span style="color: rgb(255, 191, 0);">n</span><span style="color: rgb(128, 255, 0);">s</span>
                    <span style="color: rgb(0, 255, 255);">a</span><span style="color: rgb(0, 128, 255);">n</span><span style="color: rgb(128, 0, 255);">d</span>
                    <span style="color: rgb(255, 0, 0);">U</span><span style="color: rgb(255, 128, 0);">p</span>
                    <span style="color: rgb(128, 255, 0);">T</span><span style="color: rgb(0, 255, 64);">o</span>
                    <span style="color: rgb(0, 128, 255);">4</span><span style="color: rgb(128, 0, 255);">5</span><span style="color: rgb(255, 0, 255);">%</span>
                    <span style="color: rgb(255, 128, 0);">o</span><span style="color: rgb(255, 191, 0);">f</span><span style="color: rgb(128, 255, 0);">f</span><span style="color: rgb(0, 255, 64);">.</span><span style="color: rgb(0, 255, 255);">.</span><span style="color: rgb(0, 128, 255);">!</span>
                </p>
            `;
            
            main.prepend(shopSection);
            mainSection.style.display = "none";
            functionality.style.display = "none";
            featurePrd.forEach((item) => (item.style.display = ""));
            featureTitle.forEach((item) => (item.style.display = "none"));
            featureP.forEach((item) => (item.style.display = "none"));
            repair.style.display = "none";
            smBanner.style.display = "none";
            seasonal.style.display = "none";
            blogSection.style.display = "none"
            aboutHead.style.display = "none"
            aboutApp.style.display = "none"
            getinTouch.style.display = "none"
            formSection.style.display = "none"
            newLetter.style.display = ""
            additemSection.style.display = "none";
            cartBillSection.style.display = "none";
            shoppingItemSection.style.display = "none";
            ShoppingFeaturePrd.style.display = "none"

        }
        else if(header.id === "blog"){
            ulContainer.classList.remove("sideNav");
            let shopSection = document.querySelector(".sectionShop");
            if (shopSection) {
              shopSection.remove();
            }

            shopSection = document.createElement("section");
            shopSection.className = "sectionShop";
            shopSection.id = "blogImg" 
            shopSection.innerHTML = `
                <h2 class="shope-header-title title-h2">#Read More Blog About Cara</h2>
                <p class="shope-header-title shop-rainbow-container">
                    <span style="color: rgb(0, 15, 255);">R</span><span style="color: rgb(0, 255, 136);">e</span><span style="color: rgb(255, 255, 0);">a</span><span style="color: rgb(255, 165, 0);">d</span>
                    <span style="color: rgb(0, 15, 255);">a</span><span style="color: rgb(0, 255, 136);">l</span><span style="color: rgb(255, 255, 0);">l</span>
                    <span style="color: rgb(165, 42, 42);">c</span><span style="color: rgb(0, 15, 255);">a</span><span style="color: rgb(0, 255, 136);">s</span><span style="color: rgb(255, 255, 0);">e</span>
                    <span style="color: rgb(165, 42, 42);">s</span><span style="color: rgb(0, 15, 255);">t</span><span style="color: rgb(0, 255, 136);">u</span><span style="color: rgb(255, 255, 0);">d</span><span style="color: rgb(255, 165, 0);">i</span><span style="color: rgb(165, 42, 42);">e</span><span style="color: rgb(0, 15, 255);">s</span>
                    <span style="color: rgb(255, 255, 0);">b</span><span style="color: rgb(255, 165, 0);">l</span><span style="color: rgb(165, 42, 42);">o</span><span style="color: rgb(0, 15, 255);">g</span>
                    <span style="color: rgb(255, 255, 0);">a</span><span style="color: rgb(255, 165, 0);">b</span><span style="color: rgb(165, 42, 42);">o</span><span style="color: rgb(0, 15, 255);">u</span><span style="color: rgb(0, 255, 136);">t</span>
                    <span style="color: rgb(255, 165, 0);">o</span><span style="color: rgb(165, 42, 42);">u</span><span style="color: rgb(0, 15, 255);">r</span>
                    <span style="color: rgb(255, 255, 0);">p</span><span style="color: rgb(255, 165, 0);">r</span><span style="color: rgb(165, 42, 42);">o</span><span style="color: rgb(0, 15, 255);">d</span><span style="color: rgb(0, 255, 136);">u</span><span style="color: rgb(255, 255, 0);">c</span><span style="color: rgb(255, 165, 0);">t</span><span style="color: rgb(165, 42, 42);">s</span>
                </p>
            `;
            main.prepend(shopSection);
            blogSection.style.display = "block"
            mainSection.style.display = "none";
            functionality.style.display = "none";
            featurePrd.forEach(item => item.style.display="none")
            repair.style.display = "none";
            smBanner.style.display = "none";
            seasonal.style.display = "none";
            aboutHead.style.display = "none";
            aboutApp.style.display = "none";
            getinTouch.style.display = "none"
            formSection.style.display = "none"
            newLetter.style.display = ""
            additemSection.style.display = "none"
            cartBillSection.style.display = "none";
            shoppingItemSection.style.display = "none"
            ShoppingFeaturePrd.style.display = "none"
        }
        else if(header.id === "about"){
            ulContainer.classList.remove("sideNav");
            let shopSection = document.querySelector(".sectionShop");
            if (shopSection) {
              shopSection.remove();
            }

            shopSection = document.createElement("section");
            shopSection.className = "sectionShop";
            shopSection.id = "aboutImg";
            shopSection.innerHTML = `
                <h2 class="shope-header-title title-h2">#About Cara</h2>
                <p class="shope-header-title shop-rainbow-container">
                    <span style="color: rgb(0, 15, 255);">C</span><span style="color: rgb(0, 255, 136);">h</span><span style="color: rgb(255, 255, 0);">e</span><span style="color: rgb(255, 165, 0);">c</span><span style="color: rgb(0, 15, 255);">k</span>
                    <span style="color: rgb(255, 255, 0);">I</span><span style="color: rgb(255, 165, 0);">f</span>
                    <span style="color: rgb(0, 255, 136);">I</span><span style="color: rgb(255, 255, 0);">s</span><span style="color: rgb(255, 165, 0);">s</span><span style="color: rgb(0, 15, 255);">u</span><span style="color: rgb(0, 255, 136);">e</span><span style="color: rgb(255, 255, 0);">d</span>
                    <span style="color: rgb(0, 15, 255);">A</span><span style="color: rgb(0, 255, 136);">b</span><span style="color: rgb(255, 255, 0);">o</span><span style="color: rgb(255, 165, 0);">u</span><span style="color: rgb(0, 15, 255);">t</span>
                    <span style="color: rgb(255, 255, 0);">C</span><span style="color: rgb(255, 165, 0);">a</span><span style="color: rgb(0, 15, 255);">r</span><span style="color: rgb(0, 255, 136);">a</span>
                    <span style="color: rgb(255, 165, 0);">&amp;</span>
                    <span style="color: rgb(0, 255, 136);">R</span><span style="color: rgb(255, 255, 0);">e</span><span style="color: rgb(255, 165, 0);">s</span><span style="color: rgb(0, 15, 255);">o</span><span style="color: rgb(0, 255, 136);">l</span><span style="color: rgb(255, 255, 0);">v</span><span style="color: rgb(255, 165, 0);">e</span>
                </p>
            `;
            main.prepend(shopSection);
            blogSection.style.display = "none"
            functionality.style.display = ""
            mainSection.style.display = "none"
            aboutHead.style.display = "flex"
            aboutApp.style.display = "block"
            featurePrd.forEach(item => item.style.display = "none")
            repair.style.display = "none"
            smBanner.style.display = "none"
            seasonal.style.display = "none"
            blogSection.style.display = "none"
            getinTouch.style.display = "none"
            formSection.style.display = "none"
            newLetter.style.display = ""
            additemSection.style.display = "none";
            cartBillSection.style.display = "none";
            shoppingItemSection.style.display = "none"
            ShoppingFeaturePrd.style.display = "none";
        }
        else if(header.id === "contact"){
            ulContainer.classList.remove("sideNav");
            let shopSection = document.querySelector(".sectionShop");
            if (shopSection) {
              shopSection.remove();
            }

            shopSection = document.createElement("section");
            shopSection.className = "sectionShop";
            shopSection.id = "contactImg";
            shopSection.innerHTML = `
                <h2 class="shope-header-title contact-h2">#Contact Cara Feel To Free</h2>
                <p class="shope-header-title shop-rainbow-container">
                    <span style="color: rgb(0, 255, 255);">A</span><span style="color: rgb(0, 255, 0);">s</span><span style="color: rgb(255, 105, 180);">k</span>
                    <span style="color: rgb(0, 255, 255);">Y</span><span style="color: rgb(0, 255, 0);">o</span><span style="color: rgb(255, 105, 180);">u</span><span style="color: rgb(127, 255, 212);">r</span>
                    <span style="color: rgb(0, 255, 0);">A</span><span style="color: rgb(255, 105, 180);">n</span><span style="color: rgb(127, 255, 212);">y</span>
                    <span style="color: rgb(0, 255, 0);">Q</span><span style="color: rgb(255, 105, 180);">u</span><span style="color: rgb(127, 255, 212);">e</span><span style="color: rgb(0, 255, 255);">r</span><span style="color: rgb(0, 255, 0);">y</span>
                    <span style="color: rgb(127, 255, 212);">C</span><span style="color: rgb(0, 255, 255);">o</span><span style="color: rgb(0, 255, 0);">n</span><span style="color: rgb(255, 105, 180);">t</span><span style="color: rgb(127, 255, 212);">a</span><span style="color: rgb(0, 255, 255);">c</span><span style="color: rgb(0, 255, 0);">t</span>
                    <span style="color: rgb(127, 255, 212);">C</span><span style="color: rgb(0, 255, 255);">a</span><span style="color: rgb(0, 255, 0);">r</span><span style="color: rgb(255, 105, 180);">a</span>
                </p>
            `;
            main.prepend(shopSection);
            mainSection.style.display = "none"
            aboutHead.style.display = "none"
            aboutApp.style.display = "none"
            functionality.style.display = "none"
            featurePrd.forEach((item) => (item.style.display = "none"));
            repair.style.display = "none"
            smBanner.style.display = "none"
            seasonal.style.display = "none"
            blogSection.style.display = "none"
            getinTouch.style.display = "flex"
            formSection.style.display = "flex"
            newLetter.style.display = ""
            additemSection.style.display = "none";
            cartBillSection.style.display = "none";
            shoppingItemSection.style.display = "none"
            ShoppingFeaturePrd.style.display = "none";
        }
        else if(header.id === "cart"){
            ulContainer.classList.remove("sideNav");
            let shopSection = document.querySelector(".sectionShop");
            if (shopSection) {
              shopSection.remove();
            }

            shopSection = document.createElement("section");
            shopSection.className = "sectionShop";
            shopSection.id = "cartImg";
            shopSection.innerHTML = `
                <h2 class="shope-header-title contact-h2">#Cara Cart Products Here</h2>
                <p class="shope-header-title shop-rainbow-container">
                    <span style="color: rgb(7, 108, 0);">B</span><span style="color: rgb(0, 65, 75);">u</span><span style="color: rgb(0, 3, 75);">y</span>
                    <span style="color: rgb(213, 0, 158);">O</span><span style="color: rgb(7, 108, 0);">f</span><span style="color: rgb(0, 65, 75);">f</span><span style="color: rgb(0, 3, 75);">e</span><span style="color: rgb(255, 218, 32);">r</span><span style="color: rgb(213, 0, 158);">s</span>
                    <span style="color: rgb(0, 65, 75);">P</span><span style="color: rgb(0, 3, 75);">r</span><span style="color: rgb(255, 218, 32);">o</span><span style="color: rgb(213, 0, 158);">d</span><span style="color: rgb(7, 108, 0);">u</span><span style="color: rgb(0, 65, 75);">c</span><span style="color: rgb(0, 3, 75);">t</span><span style="color: rgb(255, 218, 32);">s</span>
                    <span style="color: rgb(7, 108, 0);">F</span><span style="color: rgb(0, 65, 75);">r</span><span style="color: rgb(0, 3, 75);">o</span><span style="color: rgb(255, 218, 32);">m</span>
                    <span style="color: rgb(7, 108, 0);">C</span><span style="color: rgb(0, 65, 75);">a</span><span style="color: rgb(0, 3, 75);">r</span><span style="color: rgb(255, 218, 32);">a</span>
                    <span style="color: rgb(7, 108, 0);">C</span><span style="color: rgb(0, 65, 75);">a</span><span style="color: rgb(0, 3, 75);">r</span><span style="color: rgb(255, 218, 32);">t</span>
                </p>
            `;
            main.prepend(shopSection);
            mainSection.style.display = "none";
            aboutHead.style.display = "none";
            aboutApp.style.display = "none";
            functionality.style.display = "none";
            featurePrd.forEach((item) => (item.style.display = "none"));
            repair.style.display = "none";
            smBanner.style.display = "none";
            seasonal.style.display = "none";
            blogSection.style.display = "none";
            getinTouch.style.display = "none";
            formSection.style.display = "none";
            newLetter.style.display = "none"
            additemSection.style.display = "block"
            cartBillSection.style.display = "flex"
            shoppingItemSection.style.display = "none"
            ShoppingFeaturePrd.style.display = "none";   
        }
        else if(header.id === "home"){
            ulContainer.classList.remove("sideNav");
            mainSection.style.display = "";
            functionality.style.display = "";
            featureTitle.forEach((item) => (item.style.display = ""));
            featureP.forEach((item) => (item.style.display = ""));
            smBanner.style.display = "";
            seasonal.style.display = "";
            const shopSection = document.querySelector(".sectionShop")
            if(shopSection){
                shopSection.remove()
            }
            blogSection.style.display = "none"
            featurePrd.forEach((item) => (item.style.display = ""));
            repair.style.display = ""
            aboutHead.style.display = "none"
            aboutApp.style.display = "none"
            getinTouch.style.display = "none"
            formSection.style.display = "none"
            additemSection.style.display = "none";
            cartBillSection.style.display = "none";
            shoppingItemSection.style.display = "none"
            ShoppingFeaturePrd.style.display = "none";
            newLetter.style.display = ""
        }
    })
})
let tbody = document.querySelector(".tbody");
let products = document.querySelectorAll(".product");
products.forEach((product, index) => {
    let orangeCart  = product.querySelector(".orangecart")
    if(orangeCart){
        orangeCart.addEventListener("click", (e) => {
            e.stopPropagation()
            const imgSrc = product.querySelector(".prdtImg").src;
            const name = product.querySelector(".prdctName").innerText
            const priceText = product.querySelector(".price").innerText
            const price = parseFloat(priceText.replace("$", ""))
            
            tbody.innerHTML += `
                <tr data-price="${price}">
                    <td><img class="cross" src="images/removeBtn.svg" /></td>
                    <td>
                        <img src="${imgSrc}"/>
                    </td>
                    <td>${name}</td>
                    <td>$${price}</td>
                    <td>
                        <input class="qty" type="number" value="1" min="1" />
                    </td>
                    <td class="total">$${price} </td>
                </tr>
            `;
            updateCartTotal()
        })
    }
    tbody.addEventListener("input", (e) => {
        if(e.target.classList.contains("qty")){
            const row = e.target.closest("tr")
            const price = Number(row.dataset.price)
            const qty = Number(e.target.value)
            row.querySelector(".total").textContent = `$${price * qty}`
            updateCartTotal()
        }
    }) 
    tbody.addEventListener("click", (e) => {
        if(e.target.classList.contains("cross")){
            e.target.closest("tr").remove()
            updateCartTotal()
        }
    })
  product.addEventListener("click", function () {
    window.scrollTo(0, 0);
        HeaderStyle.forEach((item) => {
          item.classList.remove("header_Active");
          if (item.id === "shop") item.classList.add("header_Active");
        });
    let brand = product.querySelector(".brand").innerText;
    let name = product.querySelector(".prdctName").innerText;
    let price = product.querySelector(".price").innerText;
    let productImgSrc = product.querySelector(".prdtImg").src;
    let r1 = document.getElementById("r1")
    let r2 = document.getElementById("r2")
    let r3 = document.getElementById("r3")
    let r4 = document.getElementById("r4")
    let producImages = document.querySelectorAll(".prdtImg");
    let random1 = Math.floor(Math.random() * producImages.length)
    let random2 = Math.floor(Math.random() * producImages.length);
    let random3 = Math.floor(Math.random() * producImages.length);
    let random4 = Math.floor(Math.random() * producImages.length);

    r1.src = `${producImages[random1].src}`
    r2.src = `${producImages[random2].src}`
    r3.src = `${producImages[random3].src}`
    r4.src = `${producImages[random4].src}`
    let ItemBrand = document.querySelector(".shopping-item-brand");
    let shoppingItemImg = document.querySelector(".shopping-item-img");
    let shoppingItemName = document.querySelector(".shoping-item-name");
    let shoppingItemPrice = document.querySelector(".shopping-item-price");
    ItemBrand.textContent = `Home/${brand}`
    shoppingItemImg.src = `${productImgSrc}`
    shoppingItemName.textContent = `${name}`
    shoppingItemPrice.textContent = `${price}`
    mainSection.style.display = "none"
    functionality.style.display = "none"
    featurePrd.forEach((item) => (item.style.display = "none"));
    repair.style.display = "none"
    smBanner.style.display = "none"
    seasonal.style.display = "none"
    shoppingItemSection.style.display = "flex"
    ShoppingFeaturePrd.style.display = "block";
    let shopSection = document.querySelector(".sectionShop");
    if(shopSection) shopSection.style.display = "none";

  });
});

const addToCartBtn = document.getElementById("addToCart");
addToCartBtn.addEventListener("click", () => {
    const imgSrc = document.querySelector(".shopping-item-img").src;
    const name = document.querySelector(".shoping-item-name").innerText;
    const priceText = document.querySelector(".shopping-item-price").innerText;
    const price = parseFloat(priceText.replace("$", ""))
    const qtyInput = document.querySelector(".shopping-item-quantity");
    const qty = Number(qtyInput.value)
    const total = price * qty

    tbody.innerHTML += `
        <tr data-price="${price}"> 
            <td><img class="cross" src="images/removeBtn.svg" /></td>
            <td><img src="${imgSrc}"/></td>
            <td>${name}</td>
            <td>$${price}</td>
            <td>
                <input class="qty" type="number" value="${qty}" min="1" />
            </td>
            <td class="total">$${total}</td>
        </tr>
    `;
    updateCartTotal()

})

const signBtn = document.querySelector(".signBtn");
signBtn.addEventListener("click", function(){
    const InputSign = document.querySelector(".signInput");
  let signInput = InputSign.value
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  let result = regex.test(signInput)
  if(result) InputSign.value = ""
})

function updateCartTotal(){
    let subtotal = 0;
    document.querySelectorAll(".tbody tr").forEach((row) => {
        const price = Number(row.dataset.price)
        const qty = Number(row.querySelector(".qty").value)
        subtotal += price * qty
    })
    document.getElementById("subtotal").textContent = `$${subtotal}`
    document.getElementById("CartTotal").textContent = `$${subtotal}`;

}