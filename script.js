const reels = [
  {
    userName: "jems_photography",
    likeCount: 1200,
    isLiked: false,
    commentCount: 300,
    shareCount: 467,
    isFollowed: false,
    caption: "Capturing moments that last forever ✨📸",
    video: "./videos/reel1.mp4",
    userProfile: "https://plus.unsplash.com/premium_photo-1764501818547-52daac608a44"
  },

  {
    userName: "herms_gate",
    likeCount: 2000,
    isLiked: true,
    commentCount: 400,
    shareCount: 1000,
    isFollowed: true,
    caption: "Nature is where I find peace 🌿",
    video: "./videos/reel2.mp4",
    userProfile: "https://images.unsplash.com/photo-1763598925601-dae5e1c30ce3"
  },

  {
    userName: "urban_diaries",
    likeCount: 856,
    isLiked: false,
    commentCount: 120,
    shareCount: 89,
    isFollowed: false,
    caption: "City lights and late nights ✨🌃",
    video: "./videos/reel3.mp4",
    userProfile: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39"
  },

  {
    userName: "travel_with_me",
    likeCount: 5400,
    isLiked: true,
    commentCount: 732,
    shareCount: 210,
    isFollowed: true,
    caption: "Exploring the world one destination at a time 🌍✨",
    video: "./videos/reel4.mp4",
    userProfile: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e"
  },

  {
    userName: "foodie_flavours",
    likeCount: 3100,
    isLiked: false,
    commentCount: 450,
    shareCount: 180,
    isFollowed: false,
    caption: "Good food = Good mood 😋🍜",
    video: "./videos/reel5.mp4",
    userProfile: "https://images.unsplash.com/photo-1506790409786-287062b21cfe"
  },

  {
    userName: "tech_vibes",
    likeCount: 1500,
    isLiked: true,
    commentCount: 280,
    shareCount: 90,
    isFollowed: false,
    caption: "New tech drops get me excited 🤖✨",
    video: "./videos/reel6.mp4",
    userProfile: "https://images.unsplash.com/photo-1502685104226-ee32379fefbe"
  },

  {
    userName: "fit_with_aria",
    likeCount: 4200,
    isLiked: false,
    commentCount: 600,
    shareCount: 350,
    isFollowed: true,
    caption: "Your daily reminder to stay active 💪🔥",
    video: "./videos/reel7.mp4",
    userProfile: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e"
  },

  {
    userName: "pet_paradise",
    likeCount: 9000,
    isLiked: true,
    commentCount: 1500,
    shareCount: 580,
    isFollowed: true,
    caption: "Pet cuteness overload 🐶❤️",
    video: "./videos/reel8.mp4",
    userProfile: "https://images.unsplash.com/photo-1517423440428-a5a00ad493e8"
  },

  {
    userName: "wanderersoul",
    likeCount: 2750,
    isLiked: false,
    commentCount: 410,
    shareCount: 120,
    isFollowed: false,
    caption: "Every sunset has a story 🌅✨",
    video: "./videos/reel9.mp4",
    userProfile: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d"
  },

  {
    userName: "music_rhythm",
    likeCount: 6700,
    isLiked: true,
    commentCount: 980,
    shareCount: 430,
    isFollowed: true,
    caption: "Feel the beat, live the moment 🎶🔥",
    video: "./videos/reel10.mp4",
    userProfile: "https://images.unsplash.com/photo-1517841905240-472988babdf9"
  }
];
let allReel = document.querySelector(".reel-holder");

function addData() {

  let sum = '';
  reels.forEach(function (elem, idx) {
    sum += `<div class="reel">
            <video autoplay loop ${elem.ismuted?'':'muted'} src="${elem.video}"></video>
            <button class="play-pause-btn">
            <i class="ri-play-fill"></i>
            </button>
            <div id=${idx} class="mute"> 
            ${elem.ismuted?'<i class="ri-volume-mute-line"></i>': '<i class="ri-volume-up-line"></i>'}
            </div>
            <div class="info">
                <div class="user">
                    <img src="${elem.userProfile}" alt="user">
                    <h4>${elem.userName}</h4>
                    <button id=${idx} class="follow">${elem.isFollowed ? 'Unfollow' : 'Follow'}</button>
                </div>
                <div class="captions">
                    <p>${elem.caption}</p>
                </div>
            </div>
            <div class="stats">
                <div id= ${idx} class="likes icon">
                    ${elem.isLiked ? '<i class=" love ri-heart-fill"></i>' : '<i class="ri-heart-line"></i>'}
                    <h4>${elem.likeCount}</h4>
                </div>
                <div id= ${idx} class="comments icon">
                    <i class="ri-chat-4-fill"></i>
                    <h4>${elem.commentCount}</h4>
                </div>
                <div id= ${idx} class="shares icon">
                    <i class="ri-share-forward-fill"></i>
                    <h4>${elem.shareCount}</h4>
                </div>
                <div class="more icon">
                    <i class="ri-more-2-fill"></i>
                </div>
            </div>

        </div>`;

    allReel.innerHTML = sum;
  })
}

allReel.addEventListener("click", function (dets) {
  if(dets.target.tagName === 'VIDEO' || dets.target.closest('.play-pause-btn')) {
    let reel = dets.target.closest('.reel');
    let video = reel.querySelector('video');
    
    if(video.paused) {
        video.play();
        reel.classList.remove('paused');
    } else {
        video.pause();
        reel.classList.add('paused');
    }
}



  if (dets.target.className == "follow") {
    if (reels[dets.target.id].isFollowed == true) {
      reels[dets.target.id].isFollowed = false;
    }
    else {
      reels[dets.target.id].isFollowed = true;
    }
    addData();
  }
  if (dets.target.className == "likes icon") {
    if (reels[dets.target.id].isLiked == true) {
      reels[dets.target.id].likeCount--;
      reels[dets.target.id].isLiked = false;

    }
    else {
      reels[dets.target.id].likeCount++;
      reels[dets.target.id].isLiked = true;

    }
    addData();
  }
  if (dets.target.className == "comments icon") {
    (reels[dets.target.id].commentCount)++;
    addData();
  }
  if (dets.target.className == "shares icon") {
    (reels[dets.target.id].shareCount)++;
    addData();
  }
  if(dets.target.className=="mute"){
    if (reels[dets.target.id].ismuted == true) {
      reels[dets.target.id].ismuted = false;
    }
    else {
      reels[dets.target.id].ismuted = true;
    }
    addData();
  }

}
);
addData();