// Menu, lưu lượt xem, tự cập nhật
const doi=m=>{document.body.dataset.m=m;document.querySelectorAll('#menu button').forEach(b=>b.dataset.m===m?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));$('xemb').textContent=m==='nien'?'Xem vận hạn':'Xem tướng';$('err').textContent=$('terr').textContent='';if(m==='nien'){if(luong||cua){tatCam();bat('cho');bao('')}}else napMay().catch(()=>{})};
document.querySelectorAll('#menu button').forEach(b=>b.onclick=()=>{doi(b.dataset.m);scrollTo(0,0)});
// Lưu lượt xem về Google Sheet qua Apps Script
const LUU='https://script.google.com/macros/s/AKfycbwkpki_CoTbwOqhJZQvKqK_S_U6dZ7FEDBkcVWYnOGkdt-wItmXIHdqluVJJX8e8lyv/exec';
let sent='';function save(n,y,g,k,muc){const r={muc,ten:n,sinh:y,gioi:g==='nam'?'Nam':'Nữ',tuoi:k.tuoi,sao:k.s[0],han:k.h[0]},id=JSON.stringify(r);if(id===sent)return;sent=id;
 const than=JSON.stringify({...r,ma:Date.now().toString(36)+Math.random().toString(36).slice(2)});
 const go=async c=>{try{const t=await fetch(LUU,{method:'POST',body:than,credentials:'omit',keepalive:true});if(!t.ok||(await t.text()).trim()!=='ok')throw 0}catch{if(c)setTimeout(()=>go(c-1),3000);else if(sent===id)sent=''}};go(2)}
wheel(null,null,2027);
// Tự cập nhật: file version.txt có số lớn hơn thì trang đang mở tự tải bản mới, giữ thông tin đang nhập và kết quả.
// Mỗi lần sửa trang: tăng số trong version.txt và tăng số ?v= trong index.html cho bằng nhau.
const BAN_=+document.documentElement.dataset.v;let cham=0,dang=false;
const kho={doc(k){try{const v=sessionStorage.getItem(k);sessionStorage.removeItem(k);return v&&JSON.parse(v)}catch{return null}},ghi(k,v){try{sessionStorage.setItem(k,JSON.stringify(v));return true}catch{return false}}};
const G=kho.doc('giu');if(G){doi(G.muc);$('ten').value=G.ten;$('sinh').value=G.sinh;if(G.g)$(G.g==='nam'?'gnam':'gnu').checked=true;sent=G.sent;if(G.kq)show(...G.kq,2027);history.scrollRestoration='manual';requestAnimationFrame(()=>scrollTo(0,G.y))}
const daThu=G?G.ban:0,luc=Date.now();
['pointerdown','keydown'].forEach(x=>addEventListener(x,()=>{cham=Date.now()},true));
const ranh=()=>!document.hidden&&Date.now()-cham>20000&&!(getSelection()+'')&&$('out2').hidden&&$('cam').dataset.k==='cho'&&!luong&&!cua;
const capNhat=async()=>{if(dang||!ranh())return;dang=true;try{const r=await fetch('version.txt?t='+Date.now(),{cache:'no-store'}),b=(await r.text()).trim();
 if(r.ok&&/^\d+$/.test(b)&&+b>BAN_&&(+b!==daThu||Date.now()-luc>600000)&&ranh()&&kho.ghi('giu',{ban:+b,muc:document.body.dataset.m,ten:$('ten').value,sinh:$('sinh').value,g:$('gnam').checked?'nam':$('gnu').checked?'nu':'',sent,kq:$('out').hidden?null:kqN,y:scrollY})){location.reload();return}}catch{}dang=false};
setInterval(capNhat,60000);document.addEventListener('visibilitychange',capNhat);
