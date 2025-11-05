export default createInitialPage;
import Logo from "./img/logo.png";

function createInitialPage(content){
    const welcome = document.createElement("p");
    const restaurantName = document.createElement("h1");
    const logo = document.createElement("img");
    const tagline = document.createElement("p");

    welcome.textContent = "Welcome to";
    restaurantName.textContent = "ONE";
    logo.setAttribute("src", Logo);
    tagline.textContent = "The restaurant that Odin himself dines in.";

    content.append(welcome, restaurantName, logo, tagline);
}
