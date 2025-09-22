var loadButton = document.querySelector('.header button');
var container = document.querySelector('.container');
var totalBussiness = document.querySelector('.header .extra-details .totalBusiness')
var actionContainer = document.querySelector('.action-container')
var allProductBtn =document.querySelector('#allProductBtn')
var activeProductBtn =document.querySelector('#activeProductBtn')
var inActiveProductBtn =document.querySelector('#inActiveProductBtn')


var products = [
    {
        productName: "Titan Watch",
        productImage: "https://www.titan.co.in/dw/image/v2/BKDD_PRD/on/demandware.static/-/Sites-titan-master-catalog/default/dw337ed080/images/Titan/Catalog/2648WM11_2.jpg?sw=360&sh=360",
        inStock: true,
        productPrice: 94599,
        quantity:22
    },
    {
        productName: "Titan Watch",
        productImage: "https://5.imimg.com/data5/SELLER/Default/2021/12/UC/PH/CV/35897240/women-watch-1000x1000.jpg",
        inStock: false,
        productPrice: 13599,
        quantity:0
    },
    {
        productName: "Titan Watch",
        productImage: "https://www.titancompany.in/sites/default/files/new%20banner%20desktop_3.jpg",
        inStock: false,
        productPrice: 81499,
        quantity:0
    },
    {
        productName: "Titan Watch",
        productImage: "https://www.titan.co.in/dw/image/v2/BKDD_PRD/on/demandware.static/-/Sites-titan-master-catalog/default/dwf9242d03/images/Titan/Catalog/2649WL04_2.jpg?sw=600&sh=600",
        inStock: true,
        productPrice: 24599,
        quantity:28
    },
    {
        productName: "Titan Watch",
        productImage: "https://assets.myntassets.com/dpr_1.5,q_30,w_400,c_limit,fl_progressive/assets/images/22768474/2023/4/14/2a93c04e-3b2d-4d70-8ae0-3f0c708aa1221681457392114Watches1.jpg",
        inStock: true,
        productPrice: 64599,
        quantity:30
    },
    {
        productName: "Titan Watch",
        productImage: "https://www.fastrack.in/dw/image/v2/BKDD_PRD/on/demandware.static/-/Sites-titan-master-catalog/default/dw78222037/images/Fastrack/Catalog/FV60069WM01W_1.jpg?sw=600&sh=600",
        inStock: false,
        productPrice: 53599,
        quantity:0
    },
    {
        productName: "Titan Watch",
        productImage: "https://tiimg.tistatic.com/fp/1/007/802/mineral-glass-material-titan-crystal-from-raga-facet-black-wrist-watch-for-ladies--700.jpg",
        inStock: true,
        productPrice: 72599,
        quantity:12
    },
    {
        productName: "Titan Watch",
        productImage: "https://www.carlington.in/cdn/shop/products/CT_2041_Green_1.webp?v=1708662981&width=800",
        inStock: false,
        productPrice: 98479,
        quantity:0
    },
    {
        productName: "Titan Watch",
        productImage: "https://www.titan.co.in/dw/image/v2/BKDD_PRD/on/demandware.static/-/Sites-titan-master-catalog/default/dwff7bb91b/images/Titan/Catalog/2775WM01F_1.jpg?sw=600&sh=600",
        inStock: true,
        productPrice: 87959,
        quantity:7
    },
    {
        productName: "Titan Watch",
        productImage: "https://images.meesho.com/images/products/20448996/08ddc_512.avif?width=512",
        inStock: true,
        productPrice: 25679,
        quantity:31
    },
    {
        productName: "Titan Watch",
        productImage: "https://img.joomcdn.net/7e5bccccebfa8db035538d24bff2f9b2b3cf3eb2_original.jpeg",
        inStock: true,
        productPrice: 98749,
        quantity:18
    },
    {
        productName: "Titan Watch",
        productImage: "https://img.joomcdn.net/de92f62ac3994b120b0d14c595ed63e73a8cc9c3_original.jpeg",
        inStock: true,
        productPrice: 76549,
        quantity:26
    },
    {
        productName: "Titan Watch",
        productImage: "https://img.joomcdn.net/433cb80b01e87db10d6c2afe273788a803cf17d8_original.jpeg",
        inStock: true,
        productPrice: 25849,
        quantity:18
    },
    {
        productName: "Titan Watch",
        productImage: "https://img.joomcdn.net/f83bffd07ec43affbf3e81448b6f3475f93375d2_original.jpeg",
        inStock: true,
        productPrice: 67899,
        quantity:22
    },
    {
        productName: "Titan Watch",
        productImage: "https://i.pinimg.com/1200x/d3/89/8b/d3898b62e7a10ed121c2941d698e20d9.jpg",
        inStock: false,
        productPrice: 25673,
        quantity:0
    },
    {
        productName: "Titan Watch",
        productImage: "https://i.pinimg.com/1200x/ef/7e/1e/ef7e1e8f5fcaa1af0769388f3d939964.jpg",
        inStock: true,
        productPrice: 79567,
        quantity:19
    },
    {
        productName: "Titan Watch",
        productImage: "https://i.pinimg.com/1200x/ab/e6/5a/abe65a105d1158cecfbd012142a0f9ba.jpg",
        inStock: true,
        productPrice: 56799,
        quantity:23
    },
    {
        productName: "Titan Watch",
        productImage: "https://i.pinimg.com/1200x/4a/e9/10/4ae910343cd588275827689d3463785e.jpg",
        inStock: false,
        productPrice: 87699,
        quantity:0
    },
    {
        productName: "Titan Watch",
        productImage: "https://m.media-amazon.com/images/I/41G5UkErXmS._SX300_SY300_QL70_FMwebp_.jpg",
        inStock: true,
        productPrice: 23599,
        quantity:27
    },
    {
        productName: "Titan Watch",
        productImage: "https://rukminim2.flixcart.com/image/1200/1200/xif0q/smartwatch/m/f/g/44-android-smart-watch-men-5g-network-bt-call-gps-x8-ultra-gen-9-original-imahaq4uxhrhqfhw.jpeg",
        inStock: false,
        productPrice: 89799,
        quantity:0
    },
    {
        productName: "Titan Watch",
        productImage: "https://assets.ajio.com/medias/sys_master/root/20221123/SS1W/637e466caeb269659cace94b/-473Wx593H-460794020-black-MODEL.jpg",
        inStock: true,
        productPrice: 78999,
        quantity:41
    },
    {
        productName: "Titan Watch",
        productImage: "https://images.meesho.com/images/products/106384110/gdytx_512.avif?width=512",
        inStock: true,
        productPrice: 99999,
        quantity:28
    },
    {
        productName: "Titan Watch",
        productImage: "https://www.jiomart.com/images/product/original/rvdhuhzfiv/iloz-new-stylish-luxury-black-dial-professional-watch-for-girls-steel-belt-quartz-analog-watches-women-product-images-rvdhuhzfiv-0-202211291317.jpg",
        inStock: false,
        productPrice: 88999,
        quantity:0
    },
    {
        productName: "Titan Watch",
        productImage: "https://m.media-amazon.com/images/I/41aZEFf+7LL._SY300_SX300_.jpg",
        inStock: false,
        productPrice: 78966,
        quantity:0
    },
    {
        productName: "Titan Watch",
        productImage: "https://m.media-amazon.com/images/I/81oS2scJ5GL._SX679_.jpg",
        inStock: true,
        productPrice: 76544,
        quantity:32
    },
    {
        productName: "Titan Watch",
        productImage: "https://m.media-amazon.com/images/I/61Y6E3Y9heL._SX679_.jpg",
        inStock: false,
        productPrice: 78999,
        quantity:0
    },
    {
        productName: "Titan Watch",
        productImage: "https://m.media-amazon.com/images/I/41Nxgr9mVvL._SY300_SX300_QL70_FMwebp_.jpg",
        inStock: false,
        productPrice: 78933,
        quantity:0
    },
    {
        productName: "Titan Watch",
        productImage: "https://m.media-amazon.com/images/I/51vco4S3XPL._SX300_SY300_QL70_FMwebp_.jpg",
        inStock: true,
        productPrice: 67344,
        quantity:22
    },
    {
        productName: "Titan Watch",
        productImage: "https://cdn.thewirecutter.com/wp-content/media/2023/06/fitnesstrackers-2048px-09819-2x1-1.jpg",
        inStock: false,
        productPrice: 54699,
        quantity:0
    },
    {
        productName: "Titan Watch",
        productImage: "https://images.meesho.com/images/products/106384113/yzmf3_512.avif?width=512",
        inStock: true,
        productPrice: 56799,
        quantity:29
    },
    {
        productName: "Titan Watch",
        productImage: "https://www.luxurygallery.in/cdn/shop/products/FCL21-F_1_800x.webp?v=1748610090",
        inStock: true,
        productPrice: 89999,
        quantity:35
    },
    {   
        productName: "Titan Watch",
        productImage: "https://assets.ajio.com/medias/sys_master/root/20240317/HuXC/65f610ff05ac7d77bbbd812d/-473Wx593H-467175318-brown-MODEL.jpg",
        inStock: true,
        productPrice: 89999,
        quantity:22
    },
];
activeProductBtn.addEventListener('click',()=>{
  allProductBtn.classList.remove('active')
  inActiveProductBtn.classList.remove('active')
  activeProductBtn.classList.add('active')

  let activeProducts = products.filter((product)=>product.inStock == true)
  container.innerHTML = ''
  activeProducts.map((product) => {
        let cardDiv = document.createElement('div');
        cardDiv.classList.add('card');

        let imgEle = document.createElement('img');
        imgEle.setAttribute('src', product.productImage);
        cardDiv.appendChild(imgEle);

        let h2Ele = document.createElement('h2');
        h2Ele.innerHTML = product.productName;
        cardDiv.appendChild(h2Ele);

        let detailsDiv = document.createElement('div');
        detailsDiv.classList.add('details');

        let availableP = document.createElement('p');
        if(product.inStock) {
            availableP.innerHTML = 'In Stock';
            availableP.classList.add('available');
        }else{
            availableP.innerHTML = 'Out of Stock';
            availableP.classList.add('not-available');
        }

        availableP.innerHTML += " ("+product.quantity+")"

        let priceP = document.createElement('p');
        priceP.innerHTML = 'Rs.' + product.productPrice;
        priceP.classList.add('price');

        detailsDiv.appendChild(availableP);
        detailsDiv.appendChild(priceP);

        cardDiv.append(detailsDiv);
        container.appendChild(cardDiv);
    })

    let totalBussiness1 = activeProducts.reduce((total,product)=>{
      return total + (Number.parseInt(product.productPrice) * Number(product.quantity))
    },0)
    totalBussiness.style.display = 'block'
    totalBussiness.innerHTML = 'Rs. '+totalBussiness1
    actionContainer.style.display = 'flex'
})

inActiveProductBtn.addEventListener('click',()=>{
  allProductBtn.classList.remove('active')
  activeProductBtn.classList.remove('active')
  inActiveProductBtn.classList.add('active')

  let inactiveProducts = products.filter((product)=>product.inStock == false)
  container.innerHTML = ''

  inactiveProducts.map((product) => {
        let cardDiv = document.createElement('div');
        cardDiv.classList.add('card');

        let imgEle = document.createElement('img');
        imgEle.setAttribute('src', product.productImage);
        cardDiv.appendChild(imgEle);

        let h2Ele = document.createElement('h2');
        h2Ele.innerHTML = product.productName;
        cardDiv.appendChild(h2Ele);

        let detailsDiv = document.createElement('div');
        detailsDiv.classList.add('details');

        let availableP = document.createElement('p');
        availableP.innerHTML = 'Out of Stock ('+product.quantity+')';
        availableP.classList.add('not-available');

        let priceP = document.createElement('p');
        priceP.innerHTML = 'Rs.' + product.productPrice;
        priceP.classList.add('price');

        detailsDiv.appendChild(availableP);
        detailsDiv.appendChild(priceP);

        cardDiv.append(detailsDiv);
        container.appendChild(cardDiv);
  })

  // Always show total as 0 for out-of-stock products
  let totalBusinessValue = 0;

  totalBussiness.style.display = 'block'
  totalBussiness.innerHTML = 'Rs. ' + totalBusinessValue
  actionContainer.style.display = 'flex'
})

allProductBtn.addEventListener('click',()=>{
  allProductBtn.classList.add('active')
  inActiveProductBtn.classList.remove('active')
  activeProductBtn.classList.remove('active')

  container.innerHTML = ''
  products.map((product) => {
        let cardDiv = document.createElement('div');
        cardDiv.classList.add('card');

        let imgEle = document.createElement('img');
        imgEle.setAttribute('src', product.productImage);
        cardDiv.appendChild(imgEle);

        let h2Ele = document.createElement('h2');
        h2Ele.innerHTML = product.productName;
        cardDiv.appendChild(h2Ele);

        let detailsDiv = document.createElement('div');
        detailsDiv.classList.add('details');

        let availableP = document.createElement('p');
        if(product.inStock) {
            availableP.innerHTML = 'In Stock';
            availableP.classList.add('available');
        }else{
            availableP.innerHTML = 'Out of Stock';
            availableP.classList.add('not-available');
        }

        availableP.innerHTML += " ("+product.quantity+")"

        let priceP = document.createElement('p');
        priceP.innerHTML = 'Rs.' + product.productPrice;
        priceP.classList.add('price');

        detailsDiv.appendChild(availableP);
        detailsDiv.appendChild(priceP);

        cardDiv.append(detailsDiv);
        container.appendChild(cardDiv);

    })

    let totalBussiness1 = products.reduce((total,product)=>{
      return total + (Number.parseInt(product.productPrice) * Number(product.quantity))
    },0)
    totalBussiness.style.display = 'block'
    totalBussiness.innerHTML = 'Rs. '+totalBussiness1
    actionContainer.style.display = 'flex'
})
loadButton.addEventListener('click', () => {
    products.map((product) => {
        let cardDiv = document.createElement('div');
        cardDiv.classList.add('card');

        let imgEle = document.createElement('img');
        imgEle.setAttribute('src', product.productImage);
        cardDiv.appendChild(imgEle);

        let h2Ele = document.createElement('h2');
        h2Ele.innerHTML = product.productName;
        cardDiv.appendChild(h2Ele);

        let detailsDiv = document.createElement('div');
        detailsDiv.classList.add('details');

        let availableP = document.createElement('p');
        if(product.inStock) {
            availableP.innerHTML = 'In Stock';
            availableP.classList.add('available');
        }else{
            availableP.innerHTML = 'Out of Stock';
            availableP.classList.add('not-available');
        }

        availableP.innerHTML += " ("+product.quantity+")"

        let priceP = document.createElement('p');
        priceP.innerHTML = 'Rs.' + product.productPrice;
        priceP.classList.add('price');

        detailsDiv.appendChild(availableP);
        detailsDiv.appendChild(priceP);

        cardDiv.append(detailsDiv);
        container.appendChild(cardDiv);

    })
    let totalBussiness1 = products.reduce((total,product)=>{
      return total + (Number.parseInt(product.productPrice) * Number(product.quantity))
    },0)
    totalBussiness.style.display = 'block'
    totalBussiness.innerHTML = 'Rs. '+totalBussiness1
    actionContainer.style.display ='flex'
})

/*
loadDataButton.addEventListener("click", () => {
    products.map((product) => {
        let cardDiv = document.createElement("div");
        cardDiv.classList.add("card");

        let imgEle = document.createElement("img");
        imgEle.setAttribute('src', product.productImage);
        imgEle.setAttribute('alt', product.productName); // It's good practice to add an alt attribute
        cardDiv.appendChild(imgEle);

        let h2Ele = document.createElement("h2");
        h2Ele.innerHTML = product.productName; // Use innerHTML or textContent to set the text
        cardDiv.appendChild(h2Ele);

        let detailsDiv = document.createElement("div");
        detailsDiv.classList.add("details"); // Add the 'details' class to the div
        
        let availableP = document.createElement("p");
        
        if (product.inStock) {
            availableP.innerHTML = "In Stock";
            availableP.classList.add("available");
        } else {
            availableP.innerHTML = "Out of Stock";
            availableP.classList.add("not-available");
        }

        let priceP = document.createElement("p");
        priceP.innerHTML = "Rs. " + product.productPrice;
        priceP.classList.add("price");

        detailsDiv.appendChild(availableP);
        detailsDiv.appendChild(priceP);
        
        cardDiv.appendChild(detailsDiv);
        container.appendChild(cardDiv);
    });
}); */