import {catsData} from './data.js'

const ermotionRadio = document.getElementById("emotion-radios")
const getImage = document.getElementById('get-image-btn')
const isGif = document.getElementById('gifs-only-option')
const memeModalInner = document.getElementById('meme-modal-inner')
const memeModel = document.getElementById('meme-modal')
const closeBtn = document.getElementById('meme-modal-close-btn')

ermotionRadio.addEventListener('change', highlightCheckPoint)
getImage.addEventListener('click', renderCat)
closeBtn.addEventListener('click', closeButton)

function closeButton(){
      memeModel.style.display = 'none'
}

function getMatachingcatsArray(){
    if(document.querySelector('input[type="radio"]:checked')){
        const checkedRadio = document.querySelector('input[type="radio"]:checked').value
        const gifChecker = isGif.checked
        
        const matchingCatsArray = catsData.filter(function(cat){
            if(gifChecker){
                return cat.emotionTags.includes(checkedRadio) && cat.isGif === true
            }else{
                return cat.emotionTags.includes(checkedRadio)
            }
        })
        return matchingCatsArray
    }
}

function getSigleCatObject(){
    const catsArray = getMatachingcatsArray()

    if(catsArray === 1){
        return catsArray[0]
    }else{
        const randomNumber = Math.floor(Math.random() * catsArray.length)
        return catsArray[randomNumber] 
    }

}
function renderCat(){
    const Catsobject = getSigleCatObject()
    let memeHtml = 
    `
        <img 
            class="cat-img" 
            src="./images/${Catsobject.image}"
            alt="${Catsobject.alt}"
        >
    `
        memeModalInner.innerHTML = memeHtml
        memeModel.style.display = 'flex'
}

function highlightCheckPoint(e){
    const radios = document.getElementsByClassName('radio')
    
    for (let radio of radios){
        radio.classList.remove('highlight')
    }

    document.getElementById(e.target.id).parentElement.classList.add('highlight')

} 

const emotionArray = []
function getEmotionsArray(cats){
  for (let cat of cats){
    for (let emotions of cat.emotionTags){
        if(!emotionArray.includes(emotions)){
            emotionArray.push(emotions)
        }   
    }
  }
  return emotionArray
}

function renderEmotionsRadio(cats){
    let emotionRadiolet = ``
    const emotions = getEmotionsArray(cats)
    for (let emotion of emotions){
        emotionRadiolet += 
        `
            <div class="radio">
                <lable for="${emotion}">${emotion}</lable>
                <input
                    type="radio"
                    id="${emotion}"
                    value="${emotion}"
                    name="radio-choice"
                >
            </div>
        `
    }
    ermotionRadio.innerHTML = emotionRadiolet
}

renderEmotionsRadio(catsData)