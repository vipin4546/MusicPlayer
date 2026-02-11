let songList = document.getElementById("songList");
let progressBar = document.getElementById("progressbar");
let nextBtn = document.getElementById("next");
let prevBtn = document.getElementById("prev");
let currentTimeUi = document.getElementById("currentTime");
let durationUi = document.getElementById("duration");
let songs = [{title: "ye tune kya kiya",artist:"arjit",src:"./songs/1.mp3",cover:"./images/cover/1.jpg"},
    {title:"titli",artist:"kk panday",src:"./songs/2.mp3",cover:"./images/cover/2.jpg"}]
    let audio = new Audio();
    let currentSongIndex = null;
    let currentSongNode = null;

    function renderSongs(){
        songList.innerHTML = "";
        songs.forEach((item ,index)=>{
            let songDiv = document.createElement("div")
            songDiv.classList.add("song-card")
            songDiv.dataset.index = index
            let titleUi = document.createElement("h3")
            let songCover = document.createElement('img')
            let artistUi = document.createElement("h4")
            let playBtn = document.createElement('button')
            titleUi.innerText = item.title;
            artistUi.innerText = item.artist;
            playBtn.innerText = "Play"
            playBtn.classList.add("play-btn");
            songCover.src = item.cover;
            songDiv.appendChild(titleUi);
            songDiv.appendChild(artistUi);
            songDiv.appendChild(songCover);
            songDiv.appendChild(playBtn);
            songList.appendChild(songDiv);
        })

    }
    function listenEvent(){
        songList.addEventListener('click',(e)=>{
            if(e.target.classList.contains("play-btn")){
                storeVariable(e.target);
                currentSongIndex = Number(e.target.parentElement.dataset.index);
                playSong();
                e.target.classList.remove("play-btn")
                e.target.classList.add("pause-btn");
                
            }
            else if(e.target.classList.contains("pause-btn")){
                pauseSong();
                e.target.classList.remove("pause-btn")
                e.target.classList.add("play-btn");
               

            }
        })
    }
function playSong(){
    audio.src = songs[currentSongIndex].src
    audio.play();

}

function pauseSong(){
    audio.pause();
}
 function storeVariable(temp){
    if(currentSongNode!=null){
        currentSongNode.classList.remove("pause-btn")
        currentSongNode.classList.add("play-btn")
    }
    currentSongNode = temp;
    


 }
 audio.addEventListener("loadedmetadata",()=>{
    progressBar.max = audio.duration;
    durationUi.innerText = formatTime(audio.duration)
 })
 audio.addEventListener("timeupdate",()=>{
    progressBar.value = audio.currentTime;
    currentTimeUi.innerText = formatTime(audio.currentTime)
 })
 progressBar.addEventListener("input",()=>{
    audio.currentTime = progressBar.value
   
 })
 function formatTime(time){
    let minutes = Math.floor(time/60);
    let seconds = Math.floor(time%60)

    if(seconds < 10){
        seconds = "0" + seconds;
    }
    return `${minutes}:${seconds}`
 }
 nextBtn.addEventListener('click',()=>{
   if(currentSongIndex == null) return;
   currentSongIndex++;
   if(currentSongIndex>=songs.length){
    currentSongIndex == 0;
   }
   playSong();
   updateButtonUi()

 })
 prevBtn.addEventListener('click',()=>{
    if(currentSongIndex == null) return;
    currentSongIndex--;
    if(currentSongIndex==0){
        currentSongIndex = songs.length-1;
    }
    playSong();
    updateButtonUi()

 })
 function updateButtonUi(){
    document.querySelectorAll("button")
 }
 
 
    renderSongs();
    listenEvent();
