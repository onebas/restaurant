export default clearChildren;

function clearChildren(content){
    while(content.firstChild){
        content.removeChild(content.firstChild);
    }
}