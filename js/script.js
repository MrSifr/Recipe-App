

//close Regsiter Section
const btnClose = document.getElementById("closeBtn");
const regSection = document.getElementById("register-section");
let isClose = false;
btnClose.addEventListener("click", () => {
  regSection.style.display = "none";
  localStorage.setItem("close",!isClose);
});

//Random Image 
const randomImage = document.getElementById("img-random");

//add A favorite Meal
const favMeal = document.getElementById("fav-meal");

const Ids = getFavMealsFromLS();
const seeFavorites = document.getElementById("see-favorites");
if(Ids.length<=2){
  seeFavorites.style.display = "none";
}else{
    seeFavorites.style.display = "block";

}
// <i class="fa fa-star"></i> <span class="num-ev">(4.5)
function addMealFav(mealdata,isStared = false) {
  const mealIds = getFavMealsFromLS();
  
  const mealDiv = document.createElement("div");
  mealDiv.classList.add("meal-fav")
  mealDiv.innerHTML = `
         
           
            <div class="img-fav"><img id="img-random" src="${mealdata.strMealThumb}" alt=""></div>
            <div class="meal-fav-info">
               <div class="header-fav"> <span class="title-fav">${mealdata.strMeal}</span>  &nbsp; <i id="Id-${mealdata.idMeal}" class="fa fa-star ${isStared?"active":""}"></i></div>
                <p class="fav-desc">${mealdata.strInstructions}</p>
              <div class="fav-footer"> <p>${mealdata.strArea}&nbsp; <i class="fa fa-flag"></i></p> </div>
            </div>
    `;


  favMeal.appendChild(mealDiv);

  const starIcon = document.getElementById(`Id-${mealdata.idMeal}`);
 


  starIcon.addEventListener("click", () => {
    if(!starIcon.classList.contains("active")){
      addMealFavMealToLS(mealdata.idMeal);
     
   

    }else{
      removeFavMealFromLS(mealdata.idMeal);
          

    }
    starIcon.classList.toggle("active");
     myFavorites();
  
  });
  
}


//Lookup a single random meal
async function getRandomMeal() {
  const response = (await fetch("https://www.themealdb.com/api/json/v1/1/random.php"));
  const randomMeal = await response.json()
  const mealIds =await getFavMealsFromLS();

const isStared = mealIds.includes(String(randomMeal.meals[0].idMeal));
  
  addMealFav(randomMeal.meals[0],isStared);
}
getRandomMeal();
const isClosed = localStorage.getItem("close");
if(isClosed){
  const regSection = document.getElementById("register-section");
  regSection.style.display = "none";
}

//Lookup full meal details by id

async function getMealById(id) {
 const response = await fetch("https://www.themealdb.com/api/json/v1/1/lookup.php?i="+id);
 const mealInfo = await response.json()
 const meal = mealInfo.meals[0];
 return meal;

}
//Search meal by name

async function getMealsByTerm(term) {
  const response = await fetch("https://www.themealdb.com/api/json/v1/1/search.php?s="+term);
  const meals =await response.json()

  
  return meals;
}

function addMealFavMealToLS(mealId){
  
   const mealIds = getFavMealsFromLS();
  
    
localStorage.setItem('mealIds', JSON.stringify([...mealIds, mealId]));
   if([...mealIds, mealId].length>2){
    seeFavorites.style.display="block";
   
}else{
      seeFavorites.style.display="none";

}
}

function getFavMealsFromLS(){
let mealIds = JSON.parse(localStorage.getItem('mealIds')) || [];
   
   return mealIds
}

function removeFavMealFromLS(mealId){
  const mealIds = getFavMealsFromLS();
  console.log("delete :  ",mealId,mealIds.filter(id=>id!==mealId));
 
  
  localStorage.setItem("mealIds",JSON.stringify(mealIds.filter(id=>id!==mealId)));
  const Ids = mealIds.filter(id => id !== mealId);

if (Ids.length <= 2) {
  seeFavorites.style.display = "none";
}else{
    seeFavorites.style.display = "block";

}
}




myFavorites();

async function myFavorites(){
  const mealIds= getFavMealsFromLS();
   const favsMeals = document.getElementById("favorites-meals");
   favsMeals.innerHTML = "";
  for (let i = 0; i < (mealIds.length>2 ? 2 : mealIds.length); i++) {
  const id = mealIds[i];
  const mealInfo = await getMealById(id);
  console.log("mealInfo : ",mealInfo);
  
  const eleDiv = document.createElement("div");
  eleDiv.classList.add("meal-body","ml-5");
  
  eleDiv.innerHTML = `<div class="meal-body-child">
              <img src="${mealInfo.strMealThumb}" alt="">
           <div class="evaluated-meal"> 
            <p><i id="mealID-${mealInfo.idMeal}" class=" starClick fa fa-star active  "></i></p>
            <p><i class="fa fa-bookmark" aria-hidden="true"></i></p>
        </div>
          </div>
            <div class="fa-meal-body">
                <h3 class="fa-meal-body-title">${mealInfo.strMeal}</h3>
                <p>Categ : ${mealInfo.strCategory}</p>
                <p>${mealInfo.strArea}</p>
            </div>`

   favsMeals.appendChild(eleDiv);
   if(mealIds.length>2){
    seeFavorites.style.display="block";
   }
   const starClick = document.querySelector(`#mealID-${mealInfo.idMeal}`);
   const starAboveIcon = document.getElementById(`Id-${mealInfo.idMeal}`);
   starClick.addEventListener("click",()=>{
     if(starClick.classList.contains("active")){
    
      if(starAboveIcon!=null &&starAboveIcon.classList.contains("active")){
        starAboveIcon.classList.remove("active");
      }
      
      removeFavMealFromLS(mealInfo.idMeal);
      
      myFavorites();
     }
    starClick.classList.toggle("active");
      
   })
  }


}


// const seeFavorites = document.getElementById("see-favorites");

seeFavorites.addEventListener("click",()=>{

})

//Search Section
const searchButton = document.getElementById("search-ID");
const searchList = document.querySelector(".search-list");
const searchIdterm = document.querySelector("#searchTerm-id");
  const searchListDiv = document.getElementById("mealsFounded");
  const searchTerm = document.getElementById("searchTerm");


searchTerm.addEventListener("click",async()=>{
   console.log("outerHTML : ",searchList);
   searchIdterm.value = searchTerm.value
   searchList.classList.remove("hidden");
})



const closeButton = document.getElementById("closeButton");
closeButton.addEventListener("click",()=>{

  
  searchList.classList.add("hidden");
})

async function displayElements(term){
  searchListDiv.innerHTML = "";
 
  const res = await getMealsByTerm(term);
  const meals = res.meals;
  
  for(var i=0;i<meals.length;i++){

  const divEle = document.createElement("div");
 
  divEle.classList.add("meal-ele");
  
  
  divEle.innerHTML = `
  
            <div class="container-header">
                <div class="iconImage"> <img src="${meals[i].strMealThumb}" alt="${meals[i].strMeal}"></div>
                <div>
                <a onclick="clickItem('${meals[i].idMeal}')">
                  <h3>${meals[i].strMeal}</h3>
                </a>                       
                <div>Dessert</div>
                </div>
            </div>
            <div class="desc-search">${meals[i].strInstructions}</div>`

          
            
  searchListDiv.appendChild(divEle);
  }
  console.log(searchListDiv);
  
 

  


}
searchButton.addEventListener("click",async()=>{
  
await displayElements(searchIdterm.value);
  
})


searchIdterm.addEventListener("keypress", function onEvent(event) {
    if (event.key === "Enter") {
        searchButton.click();
    }
  })
const containerMealInfo = document.querySelector(".mealInfo");

async function clickItem(mealID){
containerMealInfo.classList.remove("hidden");
  const mealInfo  = await getMealById(mealID);
  console.log(mealInfo);
  
const container = document.createElement("div");

let listItems = "";
for (let i = 1; i <= 20; i++) {
  let ingredient = mealInfo[`strIngredient${i}`];
  if (ingredient && ingredient.trim() !== "") {
    listItems += `<li>${ingredient}</li>`;
  }
}




container.innerHTML = 
`
               <div class="container-meal-info">
                <div class="iconImage"> <img src="${mealInfo.strMealThumb}" alt="${mealInfo.strMeal}"></div>
                <div class="infoMeal">
                     <h3>${mealInfo.strMeal}</h3> 
                       <div>Dessert</div>
                </div>
            </div>
            <div class="desc-search-meal-info">${mealInfo.strInstructions}</div>
            <div class="mealInfo-ingredients-title" >Ingredients</div>
            <ul class="mealInfo-ingreds">
            ${listItems}
            
            </ul>
            
            `

            containerMealInfo.appendChild(container)

}

const closeButtonMealInfo = document.getElementById("closeButtonMealInfo");
closeButtonMealInfo.addEventListener("click",()=>{
  
    searchList.classList.add('hidden');
  containerMealInfo.classList.add("hidden");

})
const containerSeeAllFavs = document.querySelector(".container-see-allFav");
const SeeAllFavs = document.querySelector(".see-allFavorites");
seeFavorites.addEventListener("click",async()=>{
  containerSeeAllFavs.classList.remove("hidden");
await getDisplayAllFavorites();
})
async function getDisplayAllFavorites(){
  SeeAllFavs.innerHTML = "";

  const meals = await getFavMealsFromLS();
  for(let i = 0;i<meals.length;i++){
    const meal = meals[i];
    
     console.log("mealInfo : ",meal);
    const mealInfo  = await getMealById(meal);
    console.log("mealInfo : ",mealInfo);
    const divEl = document.createElement("div");
    divEl.classList.add("favMealCard");
    divEl.innerHTML = `
    <div class="img-ifav"><img id="img-irandom" src="${mealInfo.strMealThumb}" alt="${mealInfo.strMeal}"></div>
            
    <div class="meal-fav-info">
               <div class="header-ifav"> <span class="title-fav">${mealInfo.strMeal}</span>  &nbsp; <i class="fa fa-star active"></i></div>
                <p class="fav-idesc">${mealInfo.strInstructions}</p>
              <div class="fav-ifooter"> <p>${mealInfo.strArea}&nbsp; <i class="fa fa-flag"></i></p> </div>
            </div>
    `;
    SeeAllFavs.appendChild(divEl);
  }
  
}

const closeBtnFav = document.getElementById("closeButtonMealInfoFav");
closeBtnFav.addEventListener("click",()=>{
  containerSeeAllFavs.classList.add("hidden");
})