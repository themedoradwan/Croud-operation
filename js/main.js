var productNameInput = document.getElementById("productName");
var productPriceInput = document.getElementById("productPrice");
var productCategoryInput = document.getElementById("productCategory");
var productDescriptionInput = document.getElementById("productDescription");
var productImageInput = document.getElementById("productImage");




if(localStorage.getItem("productList") !==null ){
    productList =JSON .parse(localStorage.getItem("productList"));
    displayProduct();
    
}


var productList = [];
 function addProduct(){
   var product = {
    name:productNameInput.value,
    price:productPriceInput.value,
    category:productCategoryInput.value,
    description:productDescriptionInput.value,
    image:"../images/Apple iPhone 13.jpg",

   }
   productList.push(product);

   localStorage.setItem("productList" ,JSON.stringify(productList));

   displayProduct();

   resetAllInputes();
 };
 function resetAllInputes(){
    productNameInput.value="";
    productPriceInput.value="";
   productCategoryInput.value="";
   productDescriptionInput.value="";

 }

 function displayProduct(){
    if(productList.length === 0){
        document.getElementById("rowData") .innerHTML =`
<div class="col-12 text-center py-5">
        <div class="mb-4">
          <i class="fa-solid fa-box-open text-muted" style="font-size: 5rem;"></i>
        </div>
        <h2 class="h4 text-muted mb-3">No Products Found</h2>
        <p class="text-secondary">It looks like your inventory is empty. Start adding some products using the form above!</p>
      </div>
        
        `;
        return;

    }





    var carton="";
    for(var i = 0 ; i < productList.length; i++){
        carton +=`
        
          <div class="col-sm-6 col-md-4 col-lg-3">
            <div class="card">
              <img
                style="height: 250px"
                src="./images/Apple iPhone 14.jpg"
                class="card-img-top"
                alt="..."
              />
              <div class="card-body">
                <span class="badge bg-primary mb-2">"${productList[i].category}"</span>

                <h3 class="card-title h5 mb-2">"${productList[i].name}"</h3>
                <p class="card-text mb-2">
                "${productList[i].description}"
                </p>

                <div class="d-flex align-items-center gap-1 mb-2">
                  <div class="d-flex text-warning">
                    <i class="fas fa-star"></i>
                    <i class="fas fa-star"></i>
                    <i class="fas fa-star"></i>
                    <i class="fas fa-star"></i>
                    <i class="far fa-star"></i>
                  </div>
                  <span class="text-xs text-gray-400 font-medium">
                    4.2 (12)</span
                  >
                </div>

                <div>
                  <span class="d-block mb-2 fs-5 fw-medium">"${productList[i].price}"</span>
                </div>

                <div>
                  <button class="btn btn-outline-warning d-block w-100 mb-3">
                    <i class="fa-solid fa-pen-to-square"></i>
                  </button>
                  <button onclick="deleteProduct(${i})" class="btn btn-outline-danger d-block w-100">
                    <i class="fa-solid fa-trash-can"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        `
    }
    document.getElementById("rowData").innerHTML =carton;

 }
function deleteProduct(index){
    
    productList.splice(index, 1);

     localStorage.setItem("productList" ,JSON.stringify(productList));

   displayProduct();

    
}

