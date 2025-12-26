
let barrm = document.getElementById("barrm")
function barmenu() {
  barrm.classList.toggle("open")
} 



  
  function styl(color) {
    
    document.getElementById("codo").style.background = color;
    
    localStorage.setItem('background', color);
    
  }
    
    window.addEventListener('load', function() {
    const storedColor = localStorage.getItem('background');
    if (storedColor) {
          document.getElementById("codo").style.background 
= storedColor;
    }
});
    
    
   let rburger = document.getElementById("rburger")
   
   
   function rlbur(){
     rburger.classList.toggle("open")
   }
    
function usernj() {
     
    /* window.location.href = 'home.html'; */
     
     
     var username = document.getElementById('username').value;
     
     
     localStorage.setItem('pageText', username);
     
     document.getElementById('userjs').textContent = username;
}

window.onload = function() {
            var storedtext = localStorage.getItem('pageText');
            
            
            
     if (storedtext) {
           document.getElementById('userjs').textContent = storedtext;
            }
        }
        
       /* 
             function adjustFontSize() {
            var userjs = document.getElementById('userjs');
            var maxLength = 14; 
            var baseFontSize = 20;
            var reducedFontSize = 7; 

            if (userjs.textContent.length > maxLength) {
                div.style.fontSize = reducedFontSize + 'px';
            } else {
                userjs.style.fontSize = baseFontSize + 'px';
            }
        }

    
        window.onload = adjustFontSize;
        
        */
        
        
        
        
        
        document.addEventListener('DOMContentLoaded', () => {
    const fileInput = document.getElementById('filamage');
    
    // Function to update all profile pictures
    function updateProfilePics(imageUrl) {
        const profilePics = document.getElementsByClassName('chapic');
        for (let i = 0; i < profilePics.length; i++) {
            profilePics[i].src = imageUrl;
        }
    }
    
    // Load and display the saved image from localStorage
    const savedProfilePic = localStorage.getItem('profilePic');
    if (savedProfilePic) {
        updateProfilePics(savedProfilePic);
    }

    // Handle file input change
    fileInput.addEventListener('change', (event) => {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();

            reader.onload = (e) => {
                const imageDataUrl = e.target.result;
                updateProfilePics(imageDataUrl);
                localStorage.setItem('profilePic', imageDataUrl); // Save image data to localStorage
            };

            reader.readAsDataURL(file);
        }
    });
});