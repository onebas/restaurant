export default loadHome;
import Logo from "./img/logo.png"


function loadHome(content){
    const name = document.createElement("h1");
    const para = document.createElement("p");
    const logo = document.createElement("img");
    name.textContent = "ONE";
    para.textContent = "This is Valhalla on Earth, come join us and feast with the gods.";
    logo.setAttribute("src", Logo);
    

    content.append(name, para, logo);
    
}