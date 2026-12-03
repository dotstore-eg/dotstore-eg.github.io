function g(x){return document.getElementById(x)}
var P="201155534701",F=1500,cat="الكل",cart=[],ok=0,R=JSON.parse(localStorage.r||"{}"),
items=[["تيشيرت قطن",250,"01-black-cotton-tshirt","تيشيرتات"],["قميص كاجوال",350,"02-white-casual-shirt","تيشيرتات"],["بنطلون جينز",450,"03-blue-jeans","بناطيل"],["بنطلون قماش",400,"04-beige-chino-pants","بناطيل"],["جاكيت جلد",1200,"05-black-leather-jacket","جاكيتات"],["هودي",500,"06-burgundy-hoodie","جاكيتات"],["سويتر صوف",550,"07-gray-wool-sweater","جاكيتات"],["بليزر",950,"08-black-blazer","جاكيتات"],["شورت",200,"09-black-shorts","بناطيل"],["جاكيت جينز",700,"10-blue-denim-jacket","جاكيتات"],["بدلة رياضية",600,"11-black-tracksuit","بناطيل"],["بنطلون كارجو",480,"12-olive-cargo-pants","بناطيل"]];
function tabs(){var h="",a=["الكل","تيشيرتات","بناطيل","جاكيتات"];for(var i=0;i<4;i++)h+='<a class="tab'+(a[i]==cat?" on":"")+'" href="#" onclick="cat=\''+a[i]+'\';tabs();show();return false">'+a[i]+'</a>';g("tabs").innerHTML=h}
function star(i,n){R[i]=n;localStorage.r=JSON.stringify(R);show()}
function tg(){g("inv").classList.toggle("open")}
function show(){var o=[],q=g("q").value.trim(),so=g("so").value,h="";for(var i=0;i<12;i++){var t=items[i];if((cat=="الكل"||t[3]==cat)&&t[0].indexOf(q)>-1)o.push(i)}
if(so)o.sort(function(a,b){return so=="a"?items[a][1]-items[b][1]:items[b][1]-items[a][1]});
for(var j=0;j<o.length;j++){var i=o[j],t=items[i],s="";for(var n=1;n<6;n++)s+='<a href="#" class="st" onclick="star('+i+','+n+');return false">'+(n<=(R[i]||0)?"★":"☆")+'</a>';h+='<div class="card">'+(i<2?'<span class="bd">الأكثر مبيعاً</span>':'')+'<img src="'+t[2]+'.jpg"><h3>'+t[0]+'</h3><div>'+s+'</div><p>'+t[1]+' جنيه</p><select id="s'+i+'"><option>M</option><option selected>L</option></select> <select id="c'+i+'"><option>أسود</option></select><br><a class="order" href="#" onclick="now('+i+');return false">اطلب دلوقتي</a> <a class="order o2" href="#" onclick="add('+i+');return false">+ أضف للسلة</a></div>'}
g("shop").innerHTML=h;g("cnt").innerHTML=o.length+" منتج"}
function add(i){cart.push([i,g("s"+i).value,g("c"+i).value]);draw();g("inv").classList.add("open")}
function now(i){add(i);send()}
function del(k){cart.splice(k,1);draw()}
function cd(){ok=g("pc").value.trim().toUpperCase()=="DOT10";draw()}
function tot(){var t=0;for(var k=0;k<cart.length;k++)t+=items[cart[k][0]][1];var ds=ok&&t>=500?Math.round(t/10):0,d=t>=F||!t?0:+g("z").value;return[t,ds,d,t-ds+d]}
function draw(){var h="",a=tot();for(var k=0;k<cart.length;k++){var c=cart[k],it=items[c[0]];h+='<div class="ln"><span>'+it[0]+' - '+c[1]+' - '+c[2]+'</span><span>'+it[1]+'</span><a href="#" onclick="del('+k+');return false">✕</a></div>'}
g("lines").innerHTML=h||"السلة فاضية";g("cn").innerHTML=cart.length;g("pb").style.width=Math.min(100,a[0]*100/F)+"%";g("fm").innerHTML=a[0]>=F?"التوصيل مجاني 🎉":"فاضل "+(F-a[0])+" جنيه ويبقى التوصيل مجاني";g("dl").innerHTML=a[2];g("ds").innerHTML=a[1]?"-"+a[1]:"";g("tot").innerHTML=a[3]}
function send(){var m="أهلا دوت، عايز:\n",a=tot(),z=g("z");for(var k=0;k<cart.length;k++){var c=cart[k];m+=items[c[0]][0]+" مقاس "+c[1]+" لون "+c[2]+"\n"}
window.open("https://wa.me/"+P+"?text="+encodeURIComponent(m+"التوصيل "+z.options[z.selectedIndex].text+" "+a[2]+(a[1]?"\nخصم "+a[1]:"")+"\nالإجمالي "+a[3]+" جنيه"))}
tabs();show();draw()
