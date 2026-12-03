import{initializeApp}from"https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import{getFirestore,doc,setDoc,getDoc,updateDoc,addDoc,collection,getDocs,query,orderBy}from"https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
var app=initializeApp({
apiKey:"AIzaSyAm1LI9MY8DJCF6adZJVS8Um2NOVWOHwmg",
authDomain:"dot-store-9bafa.firebaseapp.com",
projectId:"dot-store-9bafa",
storageBucket:"dot-store-9bafa.firebasestorage.app",
messagingSenderId:"982520871009",
appId:"1:982520871009:web:128815b6dfecff2d141220"});
var db=getFirestore(app);
window.DB={
async saveOrder(o){
var id=String(Math.floor(100000+Math.random()*900000));
o.id=id;o.status=0;o.time=Date.now();
await setDoc(doc(db,"orders",id),o);
return id},
async getOrder(id,phone){
var s=await getDoc(doc(db,"orders",String(id).trim()));
if(!s.exists())return null;
var d=s.data();
if(String(d.phone).trim()!=String(phone).trim())return null;
return d},
async listOrders(){
var s=await getDocs(query(collection(db,"orders"),orderBy("time","desc")));
var a=[];s.forEach(function(x){a.push(x.data())});
return a},
async setStatus(id,n){await updateDoc(doc(db,"orders",String(id)),{status:n})},
async addReview(r){
r.time=Date.now();
await addDoc(collection(db,"reviews"),r)},
async getReviews(){
var s=await getDocs(query(collection(db,"reviews"),orderBy("time","desc")));
var a=[];s.forEach(function(x){a.push(x.data())});
return a}
};
window.dispatchEvent(new Event("dbready"));
