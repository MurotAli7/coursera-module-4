(function (window) {
    const byeSpeaker = {};
  
    const speakWord = "Goodbye";
  
    byeSpeaker.speak = function (name) {
      console.log(speakWord + " " + name);
    };
  
    window.byeSpeaker = byeSpeaker;
  
  })(window);
  