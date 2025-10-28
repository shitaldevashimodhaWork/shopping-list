const itemForm = document.getElementById('item-form')
const itemInput = document.getElementById('item-input')
const addButton = document.querySelector('form button')
const itemList = document.getElementById('item-list')
const clearBtn = document.getElementById('clear')
const filter = document.getElementById('filter')
const formBtn = itemForm.querySelector('button')

isEditMode = false

function displayItems(){
    const itemsFromStorage = getItemsFromStorage()

    itemsFromStorage.forEach(item => addItemToDOM(item))

    checkUI()
}
function onAddItemSubmit(e){
  e.preventDefault()
  const newItem = itemInput.value
  if( newItem === ''){
    alert('Please add something')
    return
  }

  if(isEditMode){
    const itemToEdit = itemList.querySelector('.edit-mode')
    removeItemsFromStorage(itemToEdit.textContent)
    itemToEdit.classList.remove('edit-mode')
    itemToEdit.remove()

    //if you not set it false then 
    // give error whe you add new item after edit some other
    isEditMode = false
  }else{
    if(checkItemExists(newItem)){
        alert('Thta item already exists')
        return
    }
  }
  
  //create item and add to dom
  addItemToDOM(newItem)

  //add to localStorage
  addItemToStorage(newItem)

  itemInput.value = ''
  checkUI()
}

function createButton(classes){
  const button = document.createElement('button')
  button.className = classes
  return button
}

function createIcon(classes){
  const icon = document.createElement('i')
  icon.className = classes
  return icon
}

function addItemToDOM(item){
    const  li = document.createElement('li')
    const text = document.createTextNode(item)
    li.appendChild(text)

    const button = createButton('remove-item btn-link text-red')
    const icon = createIcon('fa-solid fa-xmark')

    button.appendChild(icon)
    li.appendChild(button)

    itemList.appendChild(li)
}

function addItemToStorage(item){
    const itemsFromStorage = getItemsFromStorage()

    //add new item to array
    itemsFromStorage.push(item)
    //convert to JSON string and set to local storage
    localStorage.setItem('items', JSON.stringify(itemsFromStorage))
}


function getItemsFromStorage(){
    let itemsFromStorage;
    if(localStorage.getItem('items') === null){
        itemsFromStorage = []
    } else{
        itemsFromStorage = JSON.parse(localStorage.getItem('items'))
    }

    return itemsFromStorage
}

function onClickItem(e){
    if(e.target.parentElement.classList.contains('remove-item')){
        removeItem(e.target.parentElement.parentElement)
    } else {
        setItemToEdit(e.target)
    }
}

function setItemToEdit(item){
    itemList.querySelectorAll('li').forEach(i => i.classList.remove('edit-mode'))
    isEditMode = true;
    // item.style.color = '#ccc'
    item.classList.add('edit-mode');

    formBtn.innerHTML = '<i class="fa-solid fa-pen"></i> Update Item'
    itemInput.value = item.textContent
    formBtn.style.backgroundColor = '#228822'
}
function removeItemsFromStorage(item){
    let itemsFromStorage = getItemsFromStorage()

    //filter out items to be removed
    itemsFromStorage = itemsFromStorage.filter(i => i != item)

    //Re-set to Local Storage
    localStorage.setItem('items', JSON.stringify(itemsFromStorage))
}
function removeItem(item){
        if(window.confirm('Are you sure?')){
            //Remove Item from DOM
            item.remove()

            //Remove item from storage
            removeItemsFromStorage(item.textContent)
            checkUI()
        }
}
function clearItems(e){
    while(itemList.firstChild){
        itemList.removeChild(itemList.firstChild)
    }

    //clear from localStorage
    localStorage.removeItem('items')
    checkUI()
}

function filterItems(e){
    const items = itemList.querySelectorAll('li')
    // const itemContent = Array.from(items).map(item => item.textContent.toLocaleLowerCase())

    const text = e.target.value.toLowerCase()
    // const filtered = itemContent.filter(item => item.includes(text))

    items.forEach(item => {
        const itemName = item.firstChild.textContent.toLowerCase()

        // if(!itemName.includes(text)){
        //     item.style.display = 'none'
        // }else{
        //     item.style.display = 'flex'
        // }

        if(itemName.indexOf(text) !== -1){
            item.style.display = 'flex'
        }else{
            item.style.display = 'none'
        }
    })
}

function checkUI(){
    itemInput.value =''
    //Should put here not in global scope
    const items = itemList.querySelectorAll('li')

    if(items.length === 0){
        filter.style.display  = 'none'
        clearBtn
    .style.display  = 'none'
    } else {
        filter.style.display  = 'block'
        clearBtn
    .style.display  = 'block'
    }
    formBtn.innerHTML = '<i class="fa-solid fa-plus"></i> Add Items'
    formBtn.style.backgroundColor = '#333'
    isEditMode = false
}

function checkItemExists(item){
    const itemsFromStorage = getItemsFromStorage();

    return itemsFromStorage.includes(item)
}
//Initialize App
function init(){
    itemForm.addEventListener('submit',onAddItemSubmit)
    itemList.addEventListener('click',onClickItem)
    clearBtn.addEventListener('click',clearItems)
    filter.addEventListener('input',filterItems)
    document.addEventListener('DOMContentLoaded',displayItems)

    checkUI()
}

init()