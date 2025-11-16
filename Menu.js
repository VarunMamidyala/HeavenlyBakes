function filteritems(categeory){
    let cards=document.querySelectorAll(".card")
    let buttons=document.querySelectorAll("#filter_btns>button")
    cards.forEach((card)=>{
        if(categeory == "all"){
            card.style.display="flex"
        }else{
            if(card.classList.contains(categeory))
            {
                card.style.display="flex"
            }else{
                card.style.display="none"
            }

        }
    })

    buttons.forEach((btns)=>{
        btns.classList.remove('active')
    })
    event.target.classList.add("active")
}

// !Add to Cart Functionality

let cart=[];
let cards=document.querySelectorAll(".card")
cards.forEach((card)=>{
    let name=card.querySelector(".card_one>.card_info>h2").innerText
    // console.log(name)
    let price=Number(card.querySelector(".card_one>.card_info>p").innerText.replace("₹","").replace("/-",""))
    // console.log(price)
    let quantity=card.querySelector(".card_two>.card_quantity>.quantity")
    // console.log(quantity)

    let plus = card.querySelector(".plus")
    plus.addEventListener("click",()=>{
        quantity.innerText = Number(quantity.innerText)+1
    })

    let minus = card.querySelector(".minus")
    minus.addEventListener("click",()=>{
        let current =quantity.innerText
        if(current>0) quantity.innerText=current - 1  
    })

    // !AddtoCart Fubnctionalitys

    let addBtns = card.querySelector(".addtocart>button")
    addBtns.addEventListener("click",()=>{
        let qty=Number(quantity.innerText)
        if(qty>0){
            let existingCart = cart.find((item)=>item.name == name)
            if(existingCart){
                existingCart.qty+=qty
            }else{
                cart.push({name,qty,price})
                addBtns.style.background="green"
            }
            updateCart()
        }else{
            alert("please add somthing into the cart")
        }
    })
})
function updateCart(){
    let totalPrice=0;
    let totalQty=0;

    cart.forEach((item)=>{
       totalQty += item.qty
       totalPrice = item.price*item.qty
    })
    let cart_qty = document.getElementById("cart_quantity")
    let cart_price=document.getElementById("cart_price")

    cart_qty.innerText = totalQty
    cart_price.innerText = `₹${totalPrice}`


    let sidebar=document.querySelector("#sidebar_items")
    // console.log(sidebar)
    sidebar.innerHTML=""
    cart.forEach((item)=>{
        sidebar.innerHTML+=`
        <div class='item_info'>
        <h1>product:${item.name}</h1>
        <p>Quantity:${item.qty}</p>
        <h2>Price:${item.price}</h2>
        <button onclick='remove("${item.name}")'>Delete</button>
        </div>
        <hr>
        `
    })
}
function remove(name){
    cart=cart.filter((item)=>item.name != name)
    updateCart()
}



// !SideBar FunctionALITYS

let cart_icon=document.getElementById("cart_icon")
let sidebar=document.getElementById("sidebar")
cart_icon.addEventListener("click",()=>{
    sidebar.style.right="0px"
})

let close_sidebar = document.getElementById("close_sidebar")
close_sidebar.addEventListener("click",()=>{
    sidebar.style.right="-350px"
})





