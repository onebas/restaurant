export default loadMenu;

function loadMenu(content){
    

    const stew = document.createElement("div");
    const stewName = document.createElement("h5");
    const stewDesc = document.createElement("p");
    stew.classList.add("food")
    stewName.textContent = "Hearty Viking Stew";
    stewDesc.textContent = "A staple in the Viking diet, this rich and flavorful stew is made with slow-cooked meats, root vegetables, and a mix of earthy spices. This recipe is perfect for a cold winter night or a filling meal after a long day of adventure.";
    stew.append(stewName, stewDesc);
    
    const bread = document.createElement("div");
    const breadName = document.createElement("h5");
    const breadDesc = document.createElement("p")
    bread.classList.add("food");
    breadName.textContent = "Viking Flatbread";
    breadDesc.textContent = "This simple and versatile flatbread is made with only a few ingredients and can be enjoyed with stews, soups, or as a standalone snack.";
    bread.append(breadName, breadDesc);

    const skyr = document.createElement("div");
    const skyrName = document.createElement("h5");
    const skyrDesc = document.createElement("p")
    skyr.classList.add("food");
    skyrName.textContent = "Skyr with Honey and Nuts";
    skyrDesc.textContent = "Skyr is a traditional Icelandic dairy product, similar to yogurt, that was enjoyed by Vikings. It is high in protein and can be enjoyed with a variety of toppings.";
    skyr.append(skyrName, skyrDesc);

    const gravlax = document.createElement("div");
    const gravlaxName = document.createElement("h5");
    const gravlaxDesc = document.createElement("p")
    gravlax.classList.add("food");
    gravlaxName.textContent = "Gravlax";
    gravlaxDesc.textContent = "This Scandinavian delicacy features cured salmon with a mix of fresh herbs and spices. Gravlax is traditionally served thinly sliced on rye bread or crispbread.";
    gravlax.append(gravlaxName, gravlaxDesc);

    const container = document.createElement("div");
    container.classList.add("menu-items");
    container.append(stew, bread, skyr, gravlax);

    content.append(container);
}