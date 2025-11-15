var productcontainer=document.getElementById("product")
var search=document.getElementById("search")
var productlist=productcontainer.querySelectorAll("div")

search.addEventListener("keyup",function(){
   var enteredvalue = event.target.value.touppercase()
    
   for(count=0;count<productlist.length;count+1)
   {
    var productname = productlist[count].querySelector("p").textcontent

    if (productname.touppercase().indexof(enteredvalue)<0)
    {
        productlist[count].style.display="none"
    }
    else{
        productlist[count].style.display="block"

    }
   }
})