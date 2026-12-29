// Tính niên hạn, ô nhập, đếm ngược Tết
const $=i=>document.getElementById(i),mod=(a,b)=>((a%b)+b)%b,esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const CAN=['Canh','Tân','Nhâm','Quý','Giáp','Ất','Bính','Đinh','Mậu','Kỷ'],CHI=['Thân','Dậu','Tuất','Hợi','Tý','Sửu','Dần','Mão','Thìn','Tỵ','Ngọ','Mùi'];
// Nạp âm theo cặp năm, bắt đầu từ Giáp Tý (1984)
const NA=['Hải Trung Kim','Lư Trung Hỏa','Đại Lâm Mộc','Lộ Bàng Thổ','Kiếm Phong Kim','Sơn Đầu Hỏa','Giản Hạ Thủy','Thành Đầu Thổ','Bạch Lạp Kim','Dương Liễu Mộc','Tuyền Trung Thủy','Ốc Thượng Thổ','Tích Lịch Hỏa','Tùng Bách Mộc','Trường Lưu Thủy','Sa Trung Kim','Sơn Hạ Hỏa','Bình Địa Mộc','Bích Thượng Thổ','Kim Bạch Kim','Phú Đăng Hỏa','Thiên Hà Thủy','Đại Trạch Thổ','Thoa Xuyến Kim','Tang Đố Mộc','Đại Khê Thủy','Sa Trung Thổ','Thiên Thượng Hỏa','Thạch Lựu Mộc','Đại Hải Thủy'];
const canchi=y=>CAN[mod(y,10)]+' '+CHI[mod(y,12)],nap=y=>NA[mod(y-1984,60)>>1];
// Thứ tự theo tuổi mụ, lấy đúng công thức trong bảng tính
const HAN={nam:[0,1,2,3,4,5,6,7],nu:[4,3,2,1,0,7,6,5]},SAO={nam:[0,1,2,3,4,5,6,7,8],nu:[6,5,8,7,1,0,4,3,2]};
const MON=[{k:[1,7]},{k:[4,8]},{k:[4,8]},{k:[2,5,8]},{v:[6,10]},{k:[2,8]},{k:[3,9]},{v:[9],l:[11]},{v:[10,12]}];
const quai=(y,g)=>{const q=g==='nam'?mod(2099-y,9):mod(y-1904,9);return q===0?9:q===5?(g==='nam'?2:8):q};
const KL={1:'Phạm Kim Lâu Thân (bản thân)',3:'Phạm Kim Lâu Thê (vợ/chồng)',6:'Phạm Kim Lâu Tử (con cái)',8:'Phạm Kim Lâu Súc (tài sản/kinh tế)'},HO=['Nhất Cát (Tốt)','Nhì Nghi (Tốt)','Tam Địa Sát (Xấu)','Tứ Tấn Tài (Tốt)','Ngũ Thọ Tử (Xấu)','Lục Hoang Ốc (Xấu)'];
const tra=(sinh,g,xem)=>{const tuoi=xem-sinh+1,h=HAN[g][mod(tuoi-10,8)],s=SAO[g][mod(tuoi-10,9)],c=D.cung[quai(sinh,g)],q=D.det[g][sinh-1960].map(x=>x.map(i=>D.cau[i]).join(' ')),r=['',q[0],`${tuoi} tuổi${q[1]}`,q[2],q[3],q[4]];
 return {tuoi,h:D.han[h],s:D.sao[s],si:s,m:MON[s],c,r,yt:r[1],kl:tuoi<18?null:[KL[tuoi%9]||'Không phạm Kim Lâu',HO[mod((tuoi/10|0)-1+tuoi%10,6)]]}};
window.__tra=tra;window.__nap=y=>canchi(y)+' ('+nap(y)+')';
const P=(r,deg)=>{const a=(deg-90)*Math.PI/180;return [280+r*Math.cos(a),280+r*Math.sin(a)]};
const ORD=['Tý','Sửu','Dần','Mão','Thìn','Tỵ','Ngọ','Mùi','Thân','Dậu','Tuất','Hợi'];
const wheel=(si,chi,xem)=>{const G='#f6c851';let o=`<circle cx="280" cy="280" r="270" fill="#64070f"/><circle cx="280" cy="280" r="270" fill="none" stroke="${G}" stroke-width="4"/><circle cx="280" cy="280" r="222" fill="#8c0f1a" stroke="${G}" stroke-width="2"/>`;
 for(let i=0;i<72;i++){const [a,b]=P(222,i*5),[c,d]=P(i%6===3?270:215,i*5);o+=`<path d="M${a} ${b}L${c} ${d}" stroke="${G}" stroke-width="${i%6===3?2:1}"/>`}
 ORD.forEach((n,i)=>{const [x,y]=P(246,i*30),on=n===chi;o+=(on?`<circle cx="${x}" cy="${y}" r="23" fill="${G}"/>`:'')+`<text x="${x}" y="${y}" font-size="17" font-weight="700" fill="${on?'#4a0509':'#ffe7ae'}">${n}</text>`});
 if(si!=null){const [a,b]=P(222,ORD.indexOf(chi)*30),[c,d]=P(150,si*40);o+=`<path id="ray" d="M${a} ${b}L280 280L${c} ${d}" fill="none" stroke="${G}" stroke-width="4"/>`}
 D.sao.forEach((s,i)=>{const [x,y]=P(152,i*40),on=i===si,w=s[0].split(' ');o+=`<circle cx="${x}" cy="${y}" r="${on?50:42}" fill="${on?G:s[1]==='Cát tinh'?'#b9303a':'#4a0509'}" stroke="${G}" stroke-width="${on?5:1.5}"/>`+w.map((t,j)=>`<text x="${x}" y="${y+(j?10:-10)}" font-size="${on?19:16}" font-weight="700" fill="${on?'#4a0509':'#fff'}">${t}</text>`).join('')});
 o+=`<circle cx="280" cy="280" r="78" fill="${G}"/><circle cx="280" cy="280" r="70" fill="none" stroke="#8c0f1a" stroke-width="2"/><text x="280" y="268" font-size="44" style="font-family:Phudu,sans-serif" font-weight="800" fill="#8c0f1a">${xem}</text><text x="280" y="305" font-size="18" font-weight="700" fill="#64070f">${canchi(xem)}</text>`;
 $('wheel').innerHTML=o};
const dirs=s=>s.split('; ').map(x=>x.match(/(.+) \((.+)\)/).slice(1));
const Y={'Sinh Khí':'tài lộc, danh tiếng, thăng tiến','Thiên Y':'sức khỏe, quý nhân phù trợ','Diên Niên':'hòa khí gia đình, ổn định lâu dài','Phục Vị':'bình an, tự tin, thuận thi cử','Tuyệt Mệnh':'hao tổn sức khỏe, tài chính','Ngũ Quỷ':'tiểu nhân, thị phi, xung đột','Lục Sát':'trục trặc tình cảm, bất an','Họa Hại':'xui rủi vặt, cản trở công việc'};
const compass=(a,b)=>{const O=['Bắc','Đông Bắc','Đông','Đông Nam','Nam','Tây Nam','Tây','Tây Bắc'],m={};a.forEach(x=>m[x[0]]=[x[1],1]);b.forEach(x=>m[x[0]]=[x[1],0]);
 return '<svg id="comp" viewBox="0 0 560 560" role="img" aria-label="La bàn 8 hướng">'+O.map((n,i)=>{const [x1,y1]=P(265,i*45-22.5),[x2,y2]=P(265,i*45+22.5),[x,y]=P(178,i*45),g=m[n][1];return `<path d="M280 280L${x1} ${y1}A265 265 0 0 1 ${x2} ${y2}Z" fill="${g?'#f6c851':'#8c0f1a'}" stroke="var(--bg)" stroke-width="5"/><text x="${x}" y="${y-4}" font-size="21" font-weight="700" fill="${g?'#4a0509':'#fff'}">${n}</text><text x="${x}" y="${y+20}" font-size="17" font-weight="500" fill="${g?'#4a0509':'#ffe3d6'}">${m[n][0]}</text>`}).join('')+'<circle cx="280" cy="280" r="46" fill="var(--bg)"/><path d="M280 244l12 36h-24z" fill="#a51320"/><path d="M280 316l12-36h-24z" fill="var(--soft)"/></svg>'};
let last='';
const goi=full=>{const W=full.trim().split(/\s+/).map(w=>w[0].toLocaleUpperCase('vi')+w.slice(1));return W.slice(W.length>2&&W.at(-1)==='Anh'?-2:-1).join(' ')};
const xoaMau=()=>{$('ten').value='';$('sinh').value='';nam();$('gnam').checked=$('gnu').checked=false;wheel(null,null,2027);$('ten').focus({preventScroll:true})};
const saoChep=async(B,chu)=>{try{await navigator.clipboard.writeText(chu);B.textContent='Đã sao chép'}catch{const a=document.createElement('textarea');a.value=chu;document.body.append(a);a.select();const ok=document.execCommand('copy');a.remove();B.textContent=ok?'Đã sao chép':'Chưa sao chép được'}setTimeout(()=>B.textContent='Sao chép kết quả',2000)};
let kqN=null;const show=(full,sinh,g,xem,jump)=>{kqN=[full,sinh,g];const t=goi(full),T=esc(t),k=tra(sinh,g,xem),n=x=>esc(x).replace(/giúp (anh|chị)(?= )/g,'giúp '+T.replace(/\$/g,'$$$$'));
 wheel(k.si,CHI[mod(sinh,12)],xem);
 const bad=k.h[1]!=='Đan xen',cat=k.s[1]==='Cát tinh',hung=k.s[1]==='Hung tinh';
 const mood=cat&&bad?`Có sao tốt nâng đỡ, nhưng ${T} vẫn nên để ý phần niên hạn.`:cat?`Đây là năm khá sáng, ${T} nhớ giữ sức khỏe để tận dụng.`:hung?`${T} nên đi chậm mà chắc và chuẩn bị trước cho những tháng kỵ.`:k.h[1]==='Đại hạn'?`Sao ở mức trung bình nhưng gặp đại hạn, ${T} giữ sức khỏe và tiền bạc cẩn thận.`:`Năm ở mức trung bình, ${T} giữ nhịp ổn định là yên tâm.`;
 const M=k.m,months=Array.from({length:12},(_,i)=>{const m=i+1,c=(M.k||[]).includes(m)?'k':(M.v||[]).includes(m)?'v':(M.l||[]).includes(m)?'l':'';return `<i class="${c}"${c?` title="${c==='k'?'Tháng kỵ':c==='v'?'Tháng vượng':'Tháng lưu ý'}"`:''}>${m}</i>`}).join('');
 const a=dirs(k.c[2]),b=dirs(k.c[3]),li=x=>x.map(([d,s])=>`<li><b>${d}</b>: ${Y[s]} (${s})</li>`).join('');
 const adv=k.r?[['Cần lưu ý',T+' '+n(k.r[2])],['Cách giảm hạn',n(k.r[3])],['Điểm sáng',n(k.r[4])],['Cách tận dụng',n(k.r[5])]]:null;
 const pts=x=>'<ul>'+x.split(/(?<=\.)\s+(?=[\p{Lu}(])/u).map(y=>`<li>${y.replace(/^\((.*)\)\.$/,'$1.')}</li>`).join('')+'</ul>',row=(a,b)=>`<div class="row"><h4>${a}</h4><div>${b}</div></div>`,sec=(h,b)=>`<section class="card"><h3>${h}</h3>${b}</section>`;
 const [mean0,rite]=k.s[4].split(/ (?=Truyền thống)/),mean=g==='nam'?mean0.replace(/\s*Phụ nữ mang thai[^.]*\./g,''):mean0;
 $('out').innerHTML=`<div class="in"><h2>${T} ơi, đây là vận hạn năm 2027 của ${T}</h2><p class="lead">${T} ${k.tuoi} tuổi mụ, có sao <b>${k.s[0]}</b> chiếu mệnh và gặp hạn <b>${k.h[0]}</b>. ${mood}</p>`
 +sec('Sao và hạn trong năm',row(`Sao ${k.s[0]}<span>${k.s[1]}</span>`,pts(mean))+row(`Hạn ${k.h[0]}<span>${k.h[1]}</span>`,pts(k.h[3]))+row('Tháng âm lịch cần nhớ',`<p>${k.s[3]}</p><div class="mon">${months}</div>`)+row(rite.startsWith('Truyền thống nghênh')?'Nghênh sao':'Dâng sao',`<p>${rite}</p>`))
 +(adv?sec(`Lời khuyên cho ${T}`,adv.map(([x,y])=>row(x,pts(y))).join('')):'')
 +sec('Tuổi và hướng hợp',row('Thông tin tuổi',`<p>${canchi(sinh)}, mệnh ${nap(sinh)}. Cung ${k.c[0]}, thuộc ${k.c[1]}.</p><p>Năm 2027: ${k.yt}.</p>`)+(k.kl?row('Kim Lâu và Hoang Ốc',`<p>${k.kl[0]}.</p><p>Hoang Ốc: ${k.kl[1]}.</p>`):'')+`<div class="dir">${compass(a,b)}<div><h4>Hướng nên chọn</h4><ul>${li(a)}</ul><h4>Hướng nên tránh</h4><ul>${li(b)}</ul></div></div>`)
 +`<div class="act"><button id="again">Xem cho người khác</button><button id="copy" class="o">Sao chép kết quả</button></div></div>`;
 $('out').hidden=false;
 last=[`Vận hạn ${canchi(xem)} ${xem} của ${full.trim()}`,`Tuổi mụ ${k.tuoi}, ${canchi(sinh)} (${nap(sinh)}), ${g==='nam'?'Nam':'Nữ'}`,`Sao: ${k.s[0]} (${k.s[1]}). ${k.s[3]}`,`Niên hạn: ${k.h[0]} (${k.h[1]}). ${k.h[2]}`,...(k.r?[`Lưu ý: ${k.r[2]}`,`Giảm hạn: ${k.r[3]}`,`Điểm sáng: ${k.r[4]}`,`Tận dụng: ${k.r[5]}`]:[]),`Hướng hợp: ${k.c[2]}`,`Hướng nên tránh: ${k.c[3]}`,'Thông tin tham khảo văn hóa dân gian.'].map(x=>x.replace(/giúp (anh|chị)(?= )/g,()=>'giúp '+t)).join('\n');
 $('again').onclick=()=>{xoaMau();$('out').hidden=$('out2').hidden=true;scrollTo(0,0)};
 $('copy').onclick=e=>saoChep(e.target,last);
 if(jump){save(full.trim(),sinh,g,k,'Niên hạn');$('out').focus({preventScroll:true});$('out').scrollIntoView()}};
// Ô năm sinh: chỉ nhận 4 chữ số, từ 1960 đến 2015. Gõ sai thì báo đỏ, khóa gõ tiếp cho tới khi xóa bớt.
const hop=v=>{for(let y=1960;y<=2015;y++)if(String(y).startsWith(v))return true;return false};
let cu='';const nam=()=>{const e=$('sinh'),so=e.value.replace(/\D/g,''),chu=so!==e.value;let v=so.slice(0,4);if(cu&&!hop(cu)&&v.length>=cu.length)v=cu;if(e.value!==v)e.value=v;cu=v;const sai=!hop(v);
 e.classList.toggle('sai',sai);e.setAttribute('aria-invalid',sai);$('xemb').disabled=sai;$('ye').textContent=sai?'Năm sinh chưa đúng, bạn xóa đi và nhập lại từ 1960 đến 2015.':chu?'Ô này chỉ nhập số, gồm 4 chữ số.':''};
// Danh sách năm: bấm để chọn, gõ thì lọc theo số đã gõ
let tro=-1;const veDs=()=>{const v=$('sinh').value,l=[];for(let y=1960;y<=2015;y++)if(v.length===4||String(y).startsWith(v))l.push(y);tro=-1;$('ds').innerHTML=l.map(y=>`<li role="option" id="y${y}" aria-selected="${String(y)===v}">${y}</li>`).join('');return l.length};
const moDs=()=>{if(!veDs()){dongDs();return}$('ds').hidden=false;$('sinh').setAttribute('aria-expanded','true');const c=$('ds').querySelector('[aria-selected=true]')||($('sinh').value?null:$('y1990'));if(c)$('ds').scrollTop=c.offsetTop-110;else $('ds').scrollTop=0};
const dongDs=()=>{$('ds').hidden=true;tro=-1;$('sinh').setAttribute('aria-expanded','false');$('sinh').removeAttribute('aria-activedescendant')};
const chonNam=y=>{$('sinh').value=y;cu='';nam();dongDs()};
$('sinh').addEventListener('input',()=>{nam();$('sinh').value.length===4?dongDs():moDs()});
$('sinh').addEventListener('click',moDs);
$('mo').addEventListener('mousedown',e=>e.preventDefault());$('mo').onclick=()=>$('ds').hidden?moDs():dongDs();
$('ds').addEventListener('mousedown',e=>e.preventDefault());$('ds').onclick=e=>{const l=e.target.closest('li');if(l)chonNam(l.textContent)};
$('sinh').addEventListener('blur',dongDs);document.addEventListener('pointerdown',e=>{if(!e.target.closest('.nam'))dongDs()});
$('sinh').addEventListener('keydown',e=>{const k=e.key,b={ArrowDown:4,ArrowUp:-4,ArrowRight:1,ArrowLeft:-1}[k];if(k==='Escape'||k==='Tab'){dongDs();return}
 if($('ds').hidden){if(k==='ArrowDown'){e.preventDefault();moDs()}return}const o=[...$('ds').children];if(k==='Enter'&&tro>=0){e.preventDefault();chonNam(o[tro].textContent);return}
 if(!b||(tro<0&&Math.abs(b)===1))return;e.preventDefault();const s0=o.findIndex(x=>x.getAttribute('aria-selected')==='true');tro=tro<0?(s0>=0?s0:Math.max(0,o.findIndex(x=>x.textContent==='1990'))):Math.max(0,Math.min(o.length-1,tro+b));o.forEach((x,i)=>x.classList.toggle('on',i===tro));o[tro].scrollIntoView({block:'nearest'});$('sinh').setAttribute('aria-activedescendant',o[tro].id)});
const dem=()=>{const c=Date.parse('2027-02-06T00:00:00+07:00')-Date.now();if(c<=0){$('lich').hidden=true;$('lich').style.display='none';$('tt').textContent='Chúc mừng năm mới Đinh Mùi';return}
 const g=Math.floor(c/1000),x=[Math.floor(g/86400),Math.floor(g/3600)%24,Math.floor(g/60)%60,g%60];document.querySelectorAll('#lich b').forEach((b,i)=>{const t=i?String(x[i]).padStart(2,'0'):String(x[i]);if(b.textContent!==t)b.textContent=t});setTimeout(dem,1000-Date.now()%1000)};
dem();
$('f').addEventListener('submit',e=>{e.preventDefault();const ten=$('ten').value,s=+$('sinh').value,x=2027,g=$('gnam').checked?'nam':$('gnu').checked?'nu':'';
 const bad=!ten.trim()?['ten','Bạn điền họ tên giúp nhé.']:!/^\d{4}$/.test($('sinh').value)||s<1960||s>2015?['sinh','Bạn nhập năm sinh âm lịch gồm 4 chữ số, từ 1960 đến 2015.']:!g?['gnam','Bạn chọn giới tính Nam hoặc Nữ nhé.']:null;
 const tg=document.body.dataset.m==='tuong';$('err').textContent=bad?bad[1]:'';$('terr').textContent='';if(bad){$(bad[0]).focus();return}if(!tg){show(ten,s,g,x,true);return}
 if(!so){$('terr').textContent=anh?$('cb').className==='loi'?'Ảnh chưa dùng được, bạn chụp lại giúp nhé.':'Đang đọc ảnh, bạn chờ vài giây rồi bấm lại nhé.':'Bạn chụp hoặc chọn một ảnh gương mặt trước nhé.';$('cam').scrollIntoView({block:'nearest'});return}
 xemTuong(ten,s,g)});
