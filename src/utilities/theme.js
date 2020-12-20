let theme = false;

function setTheme(d) {
    //console.log(theme);
    theme = !theme;
    if (theme ) {
      document.documentElement.style.setProperty("--main-color", "#2A313E");
      document.documentElement.style.setProperty(
        "--main-comp-color",
        "#343744"
      );
      document.documentElement.style.setProperty(
        "--main-text-color",
        "#FFFFFF"
      );
      document.documentElement.style.setProperty(
        "--main-text-comp-color",
        "#F0F0F0"
      );
      document.documentElement.style.setProperty("--ques-text-correct", "#FFFFFF" )
      document.documentElement.style.setProperty("--ques-text-incorrect", "#FFFFFF" )
      document.documentElement.style.setProperty("--ques-text-p-correct", "#FFFFFF" )
      document.documentElement.style.setProperty("--ques-text-unattempted", "#FFFFFF" )

    }
    else{
      document.documentElement.style.setProperty("--main-color", "#F8F8F8");
      document.documentElement.style.setProperty(
        "--main-comp-color",
        "#FFFFFF"        
      );
      document.documentElement.style.setProperty(
        "--main-text-color",
        "#2D313E"
      );
      document.documentElement.style.setProperty(
        "--main-text-comp-color",
        "#2D313E"
      );
      document.documentElement.style.setProperty("--ques-text-correct", "#00CC80" )
      document.documentElement.style.setProperty("--ques-text-incorrect", "coral" )
      document.documentElement.style.setProperty("--ques-text-p-correct", "mediumaquamarine" )
      document.documentElement.style.setProperty("--ques-text-unattempted", "grey" )
    }

    // document.documentElement.style.setProperty("--main-color", "#2D313E");
  }
export default(setTheme)