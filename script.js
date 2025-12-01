let scrollcontent = document.getElementById('gallery')
let backButton = document.getElementById('backBtn')
let nextButton = document.getElementById('nextBtn')

scrollcontent.addEventListener('wheel', (e)=>{
 e.preventDefault()
 scrollcontent.scrollLeft += e.deltaY
 scrollcontent.style.scrollBehavior = 'auto'
});

nextButton.addEventListener('click', (e)=>{
 scrollcontent.style.scrollBehavior = 'smooth'
 scrollcontent.scrollLeft += 900
});

backButton.addEventListener('click', (e)=>{
 scrollcontent.style.scrollBehavior = 'smooth'
 scrollcontent.scrollLeft -= 900
});
