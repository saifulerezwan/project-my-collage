
let getButtons = async () => {
    let buttonContainer = document.getElementById('all-buttons-container');
    let fachData = await fetch('https://openapi.programming-hero.com/api/peddy/categories');
    let dataObject = await fachData.json();
    // console.log(dataObject)
    let dataArray = dataObject.categories;
    for (let item of dataArray) {
        let div = document.createElement('div');
        div.classList = 'w-fit px-3 py-2';
        div.innerHTML = `
            <button class="btn">
                <p>${item.category}</p>
            </button>
        `;
        buttonContainer.appendChild(div)
        // console.log(item.category)
    }
}

getButtons()


let getCard = async () => {
    let cardContainer = document.getElementById('all-cards')
    let allData = await fetch('https://openapi.programming-hero.com/api/peddy/pets');
    let cardData = await allData.json();
    let allCardData = cardData.pets;
    console.log(allCardData)
    for (let item of allCardData) {
        console.log(item)
        let div = document.createElement('div');
        div.classList = 'max-w-sm bg-white border border-gray-200 rounded-lg shadow-md';
        div.innerHTML = `
        <img class="rounded-t-lg" src=${item.image} alt="Mister Tartosh" />
  
      <div class="p-5">
          <h5 class="mb-2 text-xl font-bold tracking-tight text-gray-900">${item.breed}</h5>
  
          <ul class="mb-4 text-gray-700">
              <li class="flex items-center mb-1">
                  <svg class="w-5 h-5 mr-2 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 9l6 6 6-6"></path>
                  </svg>
                  Breed: ${item.category}
              </li>
              <li class="flex items-center mb-1">
                  <svg class="w-5 h-5 mr-2 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7v6a4 4 0 004 4h0a4 4 0 004-4V7"></path>
                  </svg>
                  Birth: ${item.date_of_birth}
              </li>
              <li class="flex items-center mb-1">
                  <svg class="w-5 h-5 mr-2 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v8m0 4h.01"></path>
                  </svg>
                  Gender: ${item.gender}
              </li>
              <li class="flex items-center mb-1">
                  <svg class="w-5 h-5 mr-2 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c3.866 0 7-1.343 7-3m-7 3v8"></path>
                  </svg>
                  Price: ${item.price} $
              </li>
          </ul>
  
          <!-- Buttons -->
          <div class="flex gap-3 justify-between">
              <button class="flex items-center px-2  py-2 text-xs font-medium text-white bg-[#1C7B81] rounded-md">
                  <svg class="w-5 h-5 mr-1 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                  Like
              </button>
              <button class="flex items-center px-2 py-2 text-xs font-medium text-white bg-[#1C7B81] rounded-md">
                  <svg class="w-5 h-5 mr-1 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                  Adopt
              </button>
              <button class="flex items-center px-2 text-xs py-2 font-medium text-gray-900 bg-[#1C7B81] border border-gray-300 rounded-md hover:bg-gray-200">
                  <svg class="w-5 h-5 mr-1 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4"></path>
                  </svg>
                  Details
              </button>
          </div>
      </div>
        </div>
        `
        cardContainer.appendChild(div)
    }


}

getCard()