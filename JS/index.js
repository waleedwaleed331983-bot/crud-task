var productNameInput = document.getElementById("ProductName")

var productPriceInput = document.getElementById("ProductPrice")

var productCategoryInput = document.getElementById("ProductCategory")

var productDescriptionInput = document.getElementById("ProductDescription")

var productImageInput = document.getElementById("ProductImage")

var addBtn = document.getElementById("addBtn")

var updateBtn = document.getElementById("updateBtn")

var searchProductsInput = document.getElementById("ProductSearch")

var temp

var products = []

var regex = {
    ProductName: {
        value: /^[A-Z][a-z]{2,10}$/,
        isValid: false
    },
    ProductPrice: {
        value: /^[1-9][0-9]|100$/,
        isValid: false
    },
    ProductCategory: {
        value: /^(tv|mobile|screen|laptop)$/i,
        isValid: false
    },
    ProductDescription: {
        value: /^.{10}$/,
        isValid: false
    }
}

if (localStorage.getItem("productList") !== null) {
    products = JSON.parse(localStorage.getItem("productList"))
    displayProducts(products)
}

function addProduct() {
    var product = {
        id: products.length,
        name: productNameInput.value,
        price: productPriceInput.value,
        category: productCategoryInput.value,
        description: productDescriptionInput.value,
        image: productImageInput.files[0]?.name
    }

    products.push(product)
    displayProducts(products)
    localStorage.setItem("productList", JSON.stringify(products))

    clearForm()
}

function displayProducts(list) {



    var cartona = ''

    for (var i = 0; i < list.length; i++) {

        if (list[i] == null) {
            continue
        }

        if (searchProductsInput.value == "") {
            list[i].newName = null
        }
        cartona += `
                        <tr>
                    <th scope="row">${i + 1}</th>
                    <td><img src="images/${list[i].image ? list[i].image : "not_found_image.webp"}" style = "width : 30px" alt=""></td>
                    <td>${list[i].newName ? list[i].newName : list[i].name}</td>
                    <td>${list[i].price}</td>
                    <td>${list[i].category}</td>
                    <td>${list[i].description}</td>
                    <td>
                        <button class="btn btn-danger" onclick="deleteProduct(${list[i].id})" > <i class="fa-solid fa-trash"></i> Delete</button>
                        <button class="btn btn-success" onclick = "fillProductsIputs(${i})" > <i class="fa-solid fa-pen-to-square"></i> Update</button>
                    </td>
                </tr>
        
        `
    }
    document.getElementById("myBody").innerHTML = cartona
}

function deleteProduct(id) {
    // products.splice(index, 1)
    // displayProducts(products)
    // localStorage.setItem("productList", JSON.stringify(products))

    // for(var i = 0; i < products.length; i++){
    //     if(id == products[i].id){
    //         products.splice(1,1)
    //         displayProducts(products)
    //         localStorage.setItem("productList",JSON.stringify(products))
    //         break
    //     }
    // }

    products[id] = null
    displayProducts(products)
    localStorage.setItem("productList", JSON.stringify(products))

}


function fillProductsIputs(index) {
    temp = index

    productNameInput.value = products[index]?.name
    productPriceInput.value = products[index]?.price
    productCategoryInput.value = products[index]?.category
    productDescriptionInput.value = products[index]?.description

    addBtn.classList.add("d-none")
    updateBtn.classList.replace("d-none", "d-block")
}


function updateProducts() {
    products[temp].name = productNameInput.value
    products[temp].price = productPriceInput.value
    products[temp].category = productCategoryInput.value
    products[temp].description = productDescriptionInput.value
    products[temp].image = productImageInput.files[0]?.name

    displayProducts(products)
    localStorage.setItem("productList", JSON.stringify(products))

    addBtn.classList.replace("d-none", "d-block")
    updateBtn.classList.replace("d-block", "d-none")
    clearForm()
}

function clearForm() {
    productNameInput.value = ''
    productPriceInput.value = ''
    productCategoryInput.value = ''
    productDescriptionInput.value = ''
    productImageInput.value = ''

    productNameInput.classList.remove("is-valid")
    productPriceInput.classList.remove("is-valid")
    productCategoryInput.classList.remove("is-valid")
    productDescriptionInput.classList.remove("is-valid")
}



function searchProducts(term) {
    if (term == "") {
        displayProducts(products)
        return
    }

    var searchItems = []
    for (var i = 0; i < products.length; i++) {
        if (products[i]?.name.toLowerCase().includes(term.toLowerCase())) {
            products[i].newName = products[i]?.name.replace(term, `<span class="text-danger">${term}</span>`)

            searchItems.push(products[i])
        }
    }
    displayProducts(searchItems)
}



// function validateProductInput(){
//     var regex = /^[A-Z][a-z]{2,10}$/

//     if(regex.test(productNameInput.value)){
//         productNameInput.classList.add("is-valid")
//         productNameInput.classList.remove("is-invalid")
//     } else {
//         productNameInput.classList.add("is-invalid")
//         productNameInput.classList.remove("is-valid")
//     }
//     if(productNameInput.value == ""){
//         productNameInput.classList.remove("is-invalid")
//         productNameInput.classList.remove("is-valid")
//     }
// }

function validateProductInputs(element) {


    if (regex[element.id].value.test(element.value)) {
        element.classList.add("is-valid")
        element.classList.remove("is-invalid")
        regex[element.id].isValid = true
    } else {
        element.classList.add("is-invalid")
        element.classList.remove("is-valid")
        regex[element.id].isValid = false
    }
    if (element.value == "") {
        element.classList.remove("is-invalid")

    }
    toggleBTN()
}


function toggleBTN() {
    if (regex.ProductName.isValid == true && regex.ProductPrice.isValid == true && regex.ProductCategory.isValid == true && regex.ProductDescription.isValid == true) {
        addBtn.disabled = false
    } else {
        addBtn.disabled = true
    }

    if (regex.ProductName == "" && regex.ProductPrice == "" && regex.ProductCategory == "" && regex.ProductDescription == "") {
        addBtn.disabled = true
    }
}