function g(x){return document.getElementById(x)}
var P="201155534701",cat="الكل",cart=[],R=JSON.parse(localStorage.r||"{}"),
items=[["تيشيرت قطن",250,"123644_728","تيشيرتات"],["قميص كاجوال",350,"123630_800","تيشيرتات"],["بنطلون جينز",450,"123627_395","بناطيل"],["بنطلون قماش",400,"123611_662","بناطيل"],["جاكيت جلد",1200,"123623_792","جاكيتات"],["هودي",500,"123619_681","جاكيتات"],["سويتر صوف",550,"123637_047","جاكيتات"],["بليزر",950,"123603_823","جاكيتات"],["شورت",200,"123633_571","بناطيل"],["جاكيت جينز",700,"123615_866","جاكيتات"],["بدلة رياضية",600,"123640_930","بناطيل"],["بنطلون كارجو",480,"123608_243","بناطيل"]];
function tabs(){var h="",a=["الكل","تيشيرتات","بناطيل","جاكيتات"];for(var i=0;i<4;i++)h+='<a class="tab'+(a[i]==cat?" on":"")+'" href="#" onclick="cat=\''+a[i]+'\';tabs();show();return false">'+a[i]+'</a>';g("tabs").innerHTML=h}
function star(i,n){R[i]=n;localStorage.r=JSON.stringify(R);show()}
function show(){var h="";for(var i=0;i<12;i++){var t=items[i];if(cat!="الكل"&&t[3]!=cat)continue;var s="";for(var n=1;n<6;n++)s+='<a href="#" class="st" onclick="star('+i+','+n+');return false">'+(n<=(R[i]||0)?"★":"☆")+'</a>';h+='<div class="card"><img src="IMG_20261203_'+t[2]+'.jpg"><h3>'+t[0]+'</h3><div>'+s+'</div><p>'+t[1]+' جنيه</p><select id="s'+i+'"><option>M</option><option selected>L</option></select> <select id="c'+i+'"><option>أسود</option></select><br><a class="order" href="#" onclick="add('+i+');return false">أضف للسلة</a></div>'}g("shop").innerHTML=h}
function add(i){cart.push([i,g("s"+i).value,g("c"+i).value]);draw()}
function del(k){cart.splice(k,1);draw()}
function draw(){var h="",t=0;for(var k=0;k<cart.length;k++){var c=cart[k],it=items[c[0]];t+=it[1];h+='<div class="ln"><span>'+it[0]+' - '+c[1]+' - '+c[2]+'</span><span>'+it[1]+'</span><a href="#" onclick="del('+k+');return false">✕</a></div>'}
var d=+g("z").value;g("inv").style.display=cart.length?"block":"none";g("lines").innerHTML=h;g("dl").innerHTML=d;g("tot").innerHTML=t+d}
function send(){var m="أهلا دوت، عايز:\n",t=0,z=g("z"),d=+z.value;for(var k=0;k<cart.length;k++){var c=cart[k];t+=items[c[0]][1];m+=items[c[0]][0]+" مقاس "+c[1]+" لون "+c[2]+"\n"}
window.open("https://wa.me/"+P+"?text="+encodeURIComponent(m+"التوصيل "+z.options[z.selectedIndex].text+" "+d+"\nالإجمالي "+(t+d)+" جنيه"))}
tabs();show()
