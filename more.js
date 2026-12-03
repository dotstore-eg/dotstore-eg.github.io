document.addEventListener("click",function(e){var m=e.target;if(m.tagName=="IMG"&&m.closest&&m.closest(".card")){var n=m.getAttribute("src").replace(".jpg","");for(var i=0;i<12;i++)if(items[i][2]==n)md(i)}});
function mc(){g("md").classList.remove("open")}
function md(i){var t=items[i];g("md").innerHTML='<div class="mb"><a href="#" class="x" onclick="mc();return false">✕ إغلاق</a><img src="'+t[2]+'.jpg"><h2>'+t[0]+'</h2><p>'+t[1]+' جنيه</p><p>خامة مريحة وتصميم عصري. المقاسات M و L.</p><select id="ms"><option>M</option><option selected>L</option></select> <select id="mk"><option>أسود</option></select><br><a class="order" href="#" onclick="cart.push(['+i+',g(\'ms\').value,g(\'mk\').value]);draw();mc();g(\'inv\').classList.add(\'open\');return false">أضف للسلة</a> <a class="order o2" href="#" onclick="mc();return false">كمل تسوق</a></div>';g("md").classList.add("open")}
var fs=document.createElement("script");fs.type="module";fs.src="fb.js";document.head.appendChild(fs);
g("inv").querySelector(".order").insertAdjacentHTML("beforebegin",'<div class="ln" style="display:block"><input id="cn2" placeholder="اسمك" style="width:100%;margin:3px 0;box-sizing:border-box"><input id="cp" placeholder="رقم موبايلك" style="width:100%;margin:3px 0;box-sizing:border-box"></div>');
async function send(){if(!cart.length)return;var ph=g("cp").value.trim(),nm=g("cn2").value.trim();if(!ph){alert("اكتب رقم موبايلك");return}
var a=tot(),z=g("z"),it=[],m="أهلا دوت، عايز:\n",id="";
for(var k=0;k<cart.length;k++){var c=cart[k],x=items[c[0]][0]+" مقاس "+c[1]+" لون "+c[2];it.push(x);m+=x+"\n"}
if(g("gf").checked)m+="🎁 هدية للمستلم: "+g("gn").value+" - "+g("gp").value+"\nرسالة الهدية: "+g("gm").value+"\n";
var ar=z.options[z.selectedIndex].text;
try{id=await DB.saveOrder({name:nm,phone:ph,items:it,delivery:a[2],discount:a[1],total:a[3],area:ar})}catch(e){}
m+="التوصيل "+ar+" "+a[2]+(a[1]?"\nخصم "+a[1]:"")+"\nالإجمالي "+a[3]+" جنيه\nالاسم "+nm+" - موبايل "+ph+(id?"\nرقم الطلب "+id:"");
location.href="https://wa.me/"+P+"?text="+encodeURIComponent(m)}
var en=0,T=[[".bar",0,"Free delivery on orders over 1500 EGP"],[".hero h2",0,"Latest clothes"],[".hero p",0,"Best prices, delivered to your door"],[".hero .order",0,"Shop now"],["nav a",0,"Shop"],["nav a",1,"Our story"],["nav a",2,"Contact"],["nav a",3,"Track order"],[".tr span",0,"🚚 Fast delivery"],[".tr span",1,"✔ Quality guaranteed"],[".tr span",2,"↩ 14-day returns"],["h3.t",0,"Products"],["h3.t",1,"Why choose us"],["h3.t",2,"Follow us on Instagram"]];
function lang(){en=!en;document.documentElement.dir=en?"ltr":"rtl";g("lg").textContent=en?"العربية":"English";T.forEach(function(x){var e=document.querySelectorAll(x[0])[x[1]];if(!e)return;if(!e.dataset.a)e.dataset.a=e.textContent;e.textContent=en?x[2]:e.dataset.a})}
