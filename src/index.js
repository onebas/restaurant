import "./styles.css"
import {default as intialLoad} from "./initialload.js"
import {default as clearChildren} from "./clearChildren.js"
import {default as loadHome} from "./homeLoad.js";
import {default as loadAbout} from "./aboutLoad.js";
import {default as loadMenu} from "./menuLoad.js";


const content = document.querySelector("#content")
const home = document.querySelector("#home");
const about = document.querySelector("#about");
const menu = document.querySelector("#menu");

intialLoad(content);

home.addEventListener("click", homeLoad);
about.addEventListener("click", aboutLoad);
menu.addEventListener("click", menuLoad);

function homeLoad(){
    clearChildren(content);
    loadHome(content);
}

function aboutLoad(){
    clearChildren(content);
    loadAbout(content);
}

function menuLoad(){
    clearChildren(content);
    loadMenu(content);
}