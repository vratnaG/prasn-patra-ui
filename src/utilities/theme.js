let theme = false;

function setTheme(d) {
    console.log(theme);
    theme = !theme;
    if (theme ) {
      document.documentElement.style.setProperty("--main-color", "#2D313E");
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
    }
    else{
      document.documentElement.style.setProperty("--main-color", "#F0F0F0");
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
    }

    // document.documentElement.style.setProperty("--main-color", "#2D313E");
  }
export default(setTheme)