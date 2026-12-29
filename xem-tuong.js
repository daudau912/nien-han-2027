// ===== Xem tướng: đo nét mặt trên máy người dùng, đối chiếu sách Nhân tướng học =====
// Đo nét mặt từ 478 điểm mốc. p: [{x,y,z}], W,H kích thước ảnh
function doMat(p,W,H){
 const q=i=>[p[i].x*W,p[i].y*H],d=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
 // xoay thẳng theo trục hai mắt
 const L=m(q(33),q(133)),R=m(q(362),q(263)),g=Math.atan2(R[1]-L[1],R[0]-L[0]),c=Math.cos(-g),s=Math.sin(-g),P=i=>{const [x,y]=q(i);return [x*c-y*s,x*s+y*c]};
 const X=(a,b)=>Math.abs(P(a)[0]-P(b)[0]),Y=(a,b)=>P(b)[1]-P(a)[1];
 const may=(i,u,l)=>{const dau=m(P(u[4]),P(l[4])),duoi=P(u[0]),giua=m(P(u[2]),P(l[2])),lg=Math.abs(duoi[0]-dau[0]);
  return {dai:d(dau,duoi),doc:(dau[1]-duoi[1])/lg,cong:((dau[1]+duoi[1])/2-giua[1])/lg,day:d(P(u[2]),P(l[2]))/lg}};
 const mr=may(0,[70,63,105,66,107],[46,53,52,65,55]),ml=may(1,[300,293,334,296,336],[276,283,282,295,285]),av=(a,b)=>(a+b)/2;
 const er=X(33,133),el=X(362,263),mat=av(er,el),iris=av(d(q(469),q(471)),d(q(474),q(476)));
 const cao=Y(10,152),BC=Y(9,152),ngang=X(234,454);
 const go=(a,b,c)=>{const [A,B,C]=[P(a),P(b),P(c)],u=Math.atan2(A[1]-B[1],A[0]-B[0]),v=Math.atan2(C[1]-B[1],C[0]-B[0]);let t=Math.abs(u-v)*180/Math.PI;return t>180?360-t:t};
 const mt=(Y(10,0),av(P(61)[1],P(291)[1])),mid=P(13)[1]*.5+P(14)[1]*.5;
 return {goc:g*180/Math.PI,yaw:(X(234,1)-X(454,1))/ngang,
  tren:Y(10,9)/cao,giua:Y(9,2)/cao,duoi:Y(2,152)/cao,
  tranCao:Y(10,9)/BC,tranRong:X(54,284)/BC,
  dai:cao/ngang,tran:X(54,284)/ngang,ham:X(172,397)/ngang,cam:X(150,379)/ngang,gocCam:go(172,152,397),
  mayDai:av(mr.dai,ml.dai)/mat,mayDoc:av(mr.doc,ml.doc),mayCong:av(mr.cong,ml.cong),mayDay:av(mr.day,ml.day),
  mayMat:av(Y(52,159),Y(282,386))/mat,anDuong:X(55,285)/mat,
  matDai:mat/ngang,matMm:mat/iris*11.7,matMo:av(Y(159,145),Y(386,374))/mat,cachMat:X(133,362)/mat,
  muiDai:Y(168,2)/cao,muiRong:X(64,294)/X(33,263),
  mieng:X(61,291)/X(64,294),miengMat:X(61,291)/ngang,moi:(Y(0,13)+Y(14,17))/X(61,291),ho:Y(13,14)/X(61,291),moiLech:Y(0,13)/Y(14,17),khoe:(mid-mt)/X(61,291),
  nhanTrung:Y(2,0)/Y(2,152),quyen:ngang/av(X(54,284),X(172,397))}}

const chon=(v,a,b)=>v<a?0:v>b?2:1;
// Ngưỡng ngắn/vừa/dài lấy theo phân bố đo thử trên ảnh mẫu, vì điểm mốc của máy khác cách đo tay trong sách.
const docTuong=(m,T)=>{
 const z=(v,a,s)=>(v-a)/s,zt=z(m.tren,.209,.013),zg=z(m.giua,.392,.018),zd=z(m.duoi,.405,.02),mx=Math.max(zt,zg,zd),can=mx<.9&&Math.min(zt,zg,zd)>-1.1;
 const dinh=can?['Tam Đình cân xứng','Ba phần trán, giữa mặt và cằm dài gần bằng nhau so với mức chung. Sách coi đây là tướng quân bình cả ba mặt trí lực, khí lực và hoạt lực, làm việc gì cũng dễ có chỗ đứng, cuộc sống ổn định.']
  :mx===zt?['Thượng Đình trội hơn','Phần trán nổi bật nhất. Theo sách, Thượng Đình chủ về trí lực, tượng trưng cho phần trời cho: khả năng suy nghĩ, cảm nhận, học hỏi. Người có nét này hợp việc cần đầu óc, nên để ý thêm việc biến ý tưởng thành hành động.']
  :mx===zg?['Trung Đình trội hơn','Phần từ lông mày đến mũi nổi bật nhất. Theo sách, Trung Đình chủ về khí lực, cho thấy sức phấn đấu và tài xoay xở của bản thân, càng vào trung vận càng dễ phát huy.']
  :['Hạ Đình trội hơn','Phần từ mũi xuống cằm nổi bật nhất. Theo sách, Hạ Đình chủ về hoạt lực, cho thấy sức bền và kết quả thực tế do chính mình làm ra, thiên về hậu vận.'];
 const a=z(m.tran,.861,.02),b=z(m.ham,.801,.024),l=z(m.dai,1.207,.045);
 const mat=a-b>1.2?['Dáng chữ Giáp (甲)','Trán nở, cằm thon dần. Sách nói dáng này tuổi trẻ thường được nâng đỡ, đầu óc nhanh. Phần cần vun thêm là tích lũy và giữ nền cho nửa sau cuộc đời.']
  :b-a>1.2?['Dáng chữ Do (由)','Phần dưới nở hơn phần trên. Sách tả đây là người tự lực, đi lên từ sức mình, từ trung niên trở đi mới là lúc phát.']
  :a<-.6&&b<-.6?['Dáng chữ Thân (申)','Gò má là chỗ rộng nhất, trán và cằm thu lại. Sách nói dáng này thường phải tự bươn chải sớm, bù lại bền bỉ, nét mặt càng thanh thì càng khá.']
  :l>1?['Dáng chữ Mục (目)','Khuôn mặt dài và đều từ trên xuống. Sách khuyên người có dáng này xây nền chắc từ sớm, giữ các mối quan hệ gần gũi để có chỗ dựa về sau.']
  :l<-1?['Dáng chữ Viên (圓)','Khuôn mặt tròn, đầy. Theo sách, khi các nét khác hài hòa thì đây là dáng có phúc, dễ gần. Nên chú ý giữ sức khỏe và nếp sinh hoạt.']
  :b>.5?['Dáng chữ Điền (田)','Trán và cằm đều vuông vức, đầy đặn. Sách cho rằng dáng này có vận khá đều từ trẻ đến già, hợp với sự chắc chắn, thực tế.']
  :['Dáng chữ Đồng (同)','Ba phần mặt nở đều, không phần nào lấn phần nào. Sách xếp đây vào hàng thượng cách, ba giai đoạn trẻ, trung niên và về sau đều hanh thông.'];
 const c=chon(m.tranCao,.25,.276),r=chon(m.tranRong,.882,.928);
 const tran=c===2&&r===2?['Trán cao và rộng','Sách coi là nét trí tuệ sâu và đủ: quan sát tốt, hiểu nhanh, có óc sáng tạo và dễ thích ứng, đường công việc sáng sủa.']
  :c===2?['Trán cao','Thiên về phán đoán, dễ tập trung và giàu tưởng tượng. Sách nhắc nên bám sát thực tế để ý tưởng không xa quá.']
  :r===2?['Trán rộng','Nhớ lâu, nắm việc cụ thể rất chắc, học rộng được nhiều mảng. Phần nên rèn thêm là đào sâu và tính trước các tình huống.']
  :c===0&&r===0?['Trán gọn','Thiên về quan sát trực tiếp, học qua việc làm nhiều hơn qua lý thuyết. Kinh nghiệm thực tế là chỗ mạnh nên tận dụng.']
  :['Trán vừa phải','Chiều cao và bề ngang ở mức trung bình. Theo cách nhìn của sách, đây là nét cân bằng giữa suy nghĩ và thực hành.'];
 const cong=m.mayCong>.128,cao=m.mayDoc>.03,thap=m.mayDoc<-.035,md=chon(m.mayDai,1.575,1.675);
 const may=md===2&&cao?['Lông mày dài, đuôi hướng lên','Sách gắn nét này với tính hào sảng, phóng khoáng, không câu nệ chuyện nhỏ, dễ được mọi người quý trọng.']
  :md===2?['Lông mày dài','Lông mày dài quá mắt là nét sách khen nhiều: thông minh, trung hậu, tầm nhìn rộng, tình nghĩa anh em đậm đà.']
  :cong&&thap?['Lông mày cong, đuôi xuôi','Sách gọi là nét thông minh hiền hòa, mềm mỏng, biết nhường. Nên tập nói rõ ý mình để không bị cuốn theo người khác.']
  :md===0?['Lông mày ngắn','Theo sách, người có nét này quen tự lập, ít giao du ồn ào, chọn bạn kỹ. Chủ động giữ liên lạc với người thân sẽ có thêm chỗ dựa.']
  :cong?['Lông mày vòng cung','Tính nhu hòa, dễ thông cảm và dễ hợp tác với người khác.']
  :m.mayCong<.106?['Lông mày ngang','Tính cứng cỏi, làm việc theo nguyên tắc và biết phải trái. Đôi lúc nên linh hoạt hơn một chút.']
  :['Lông mày cân đối','Dài vừa tầm mắt, độ cong vừa phải. Sách xem đây là nét thuận hòa trong giao tiếp và gia đình.'];
 const an=chon(m.anDuong,.905,.965),anT=an===2?'Ấn Đường, khoảng giữa hai đầu mày, rộng rãi: sách nói mưu sự dễ thành, tâm tính thoáng.':an===0?'Ấn Đường, khoảng giữa hai đầu mày, hơi hẹp: sách nhắc nên thả lỏng, bớt ôm lo nghĩ khi vào việc.':'Ấn Đường, khoảng giữa hai đầu mày, vừa phải: việc đến đâu tính đến đó là hợp.';
 const dm=chon(m.matDai,.187,.202),mo=chon(m.matMo,.262,.335);
 const mt=dm===2&&mo===0?['Mắt dài và thanh','Hẹp mà dài là kiểu mắt sách xếp hàng quý: trầm ổn, tinh tế, nhìn việc kỹ trước khi nói.']
  :dm===2?['Mắt dài','Sách coi mắt dài, sáng là nét cao quý, dễ đạt thành tựu và được nể trọng.']
  :mo===2?['Mắt mở lớn','Ánh nhìn cởi mở, chí khí cao, cảm xúc bộc lộ rõ. Sách khuyên giữ ánh mắt điềm tĩnh để thêm phần vững vàng.']
  :mo===0?['Mắt nhỏ gọn','Kín đáo, quan sát nhiều hơn nói. Theo sách, mắt nhỏ mà sáng và có thần thì vẫn là mắt tốt.']
  :['Mắt cân đối','Dài và mở ở mức vừa phải. Sách coi trọng nhất là ánh mắt sáng, nhìn thẳng, ngay ngắn, đó là phần có thể tự rèn.'];
 const nd=chon(m.muiDai,.285,.301),nr=chon(m.muiRong,.422,.462);
 const mui=nr===2&&nd>0?['Mũi đầy, cánh mũi rõ','Mũi là cung Tài Bạch. Sách xem mũi đầy, cánh mũi nở là nét giỏi làm ra và giữ được tiền, rõ nhất từ trung vận.']
  :nd===2?['Mũi dài','Sách gắn mũi dài, ngay ngắn với tính chính trực, có nguyên tắc và ý chí. Nên bao dung hơn với sai sót nhỏ của người khác.']
  :nr===2?['Mũi nở ngang','Nét của người có hoạt lực, tháo vát trong chuyện làm ăn. Nên có kế hoạch chi tiêu để tiền làm ra ở lại được.']
  :nd===0?['Mũi ngắn gọn','Theo sách, mũi nhỏ mà cân xứng là người hiền lành, dễ chịu. Nên mạnh dạn hơn khi cần quyết định.']
  :nr===0?['Mũi thon','Sách nói nét này rộng rãi, không nặng chuyện tiền bạc. Để dành đều đặn sẽ giúp yên tâm hơn.']
  :['Mũi cân đối','Dài và rộng vừa phải so với khuôn mặt. Sách xem mũi ngay ngắn, cân xứng là nét đủ đầy, tài vận ổn định.'];
 const q=chon(m.quyen,1.197,1.214),qu=q===2?'Lưỡng Quyền nở rộng: ý chí mạnh, tự tin, trọng tín nghĩa với bạn bè, nói ra có người nghe.':q===0?'Lưỡng Quyền gọn: cách làm việc mềm, hợp phối hợp hơn là đối đầu, nên kiên trì với mục tiêu đã chọn.':'Lưỡng Quyền vừa phải, đỡ cho mũi: có chính kiến mà vẫn dễ hòa hợp.';
 const bm=chon(m.miengMat,.375,.455),mi=chon(m.moi,.22,.315),kh=chon(m.khoe,-.012,.095);
 const mg=[bm===2?'Miệng rộng':bm===0?'Miệng nhỏ gọn':'Miệng vừa phải',(bm===2?'Miệng rộng, cân xứng là nét sách khen: phóng khoáng, có duyên ăn nói, gia vận khá. ':bm===0?'Lời nói cẩn thận, giữ ý, không thích phô trương. ':'Ăn nói chừng mực, việc làm cẩn trọng. ')+(mi===2?'Môi dày: phản ứng điềm đạm, tình cảm bền, ít thay đổi. ':mi===0?'Môi mỏng: phản ứng nhanh, bình tĩnh trước tình huống mới. ':'')+(kh===2?'Khóe miệng hướng lên: sách coi là người giữ chữ tín.':kh===0?'Khóe miệng hơi xuôi: tập cười nhiều hơn sẽ làm nét mặt sáng lên.':'')];
 const nt=chon(m.nhanTrung,.156,.214),ntT=nt===2?'Nhân Trung dài: có chính kiến, khách quan, ít bị lời khen chê làm lung lay.':nt===0?'Nhân Trung ngắn: hợp môi trường có lời động viên, được ghi nhận là làm tốt hơn hẳn.':'Nhân Trung vừa phải: tâm tính khá đều, biết nghe góp ý.';
 const cg=chon(m.gocCam,110.3,117.5),cam=cg===2?['Cằm vuông, nở','Cằm chủ về hậu vận. Sách khen cằm vuông, đầy: ý chí mạnh, chịu được áp lực, càng về sau càng vững. Nhớ lắng nghe để không thành cố chấp.']
  :cg===0?['Cằm thon','Theo sách, cằm thon là người nhạy bén, thiên về lý tưởng. Nên tích lũy sớm và đặt mục tiêu sát thực tế để về sau thong thả.']
  :['Cằm tròn','Sách xếp vào loại cằm nở, hợp chuẩn: tình cảm phong phú, dung hòa được lý tưởng và thực tế, hậu vận dễ chịu.'];
 return {dinh,mat,net:{tran:['Trán',...tran],may:['Lông mày',...may,anT],mat:['Mắt',...mt],mui:['Mũi và gò má',...mui,qu],mieng:['Miệng',...mg,ntT],cam:['Cằm',...cam]}};
};
// Bảng lưu niên trong sách: tuổi mụ ứng với bộ vị nào. [tên, vùng, điểm mốc]. Tả là bên trái của nam, nữ đổi bên.
const LN={13:['Địa Luân','tai','T'],14:['Địa Luân','tai','T'],15:['Thiên Trung','tran',10],16:['Phát Tế','tran',10],17:['Nhật Giác','tran','T',297],18:['Nguyệt Giác','tran','H',67],19:['Thiên Đình','tran',151],20:['Tả Phụ Giác','tran','T',333],21:['Hữu Phụ Giác','tran','H',104],22:['Tư Không','tran',151],23:['Biên Thành','tran','T',332],24:['Biên Thành','tran','H',103],25:['Trung Chính','tran',9],26:['Khâu Lăng','dau'],27:['Phần Mộ','dau'],28:['Ấn Đường','may',8],29:['Sơn Lâm','dau'],30:['Sơn Lâm','dau'],31:['Lăng Vân','tran','T',334],32:['Tử Khí','tran','H',105],33:['Thái Hà','may','T',282],34:['Phồn Hà','may','H',52],35:['Thái Dương','mat','T',362],36:['Thái Âm','mat','H',133],37:['Trung Dương','mat','T',473],38:['Trung Âm','mat','H',468],39:['Thiếu Dương','mat','T',263],40:['Thiếu Âm','mat','H',33],41:['Sơn Căn','mui',168],42:['Tinh Xá','mui','T',453],43:['Quang Điện','mui','H',233],44:['Niên Thượng','mui',197],45:['Thọ Thượng','mui',5],46:['Tả Quyền','mui','T',280],47:['Hữu Quyền','mui','H',50],48:['Chuẩn Đầu','mui',4],49:['Gián Đài','mui','T',294],50:['Đình Úy','mui','H',64],51:['Nhân Trung','mieng',164],52:['Tiên Khố','mieng','T',391],53:['Tiên Khố','mieng','H',165],54:['Thực Thương','mieng','T',322],55:['Lộc Thương','mieng','H',92],56:['Pháp Lệnh','mieng','T',426],57:['Pháp Lệnh','mieng','H',206],58:['Phụ Nhĩ','tai'],59:['Phụ Nhĩ','tai'],60:['Thủy Tinh','mieng',13],61:['Thừa Tương','mieng',18],62:['Địa Khố','cam','T',430],63:['Địa Khố','cam','H',210],64:['Nga Áp','mieng','T',291],65:['Ba Trì','mieng','H',61],66:['Quy Lai','mieng','T',432],67:['Quy Lai','mieng','H',212],68:['Quy Lai','mieng','T',434]};
const VT={tran:'vùng trán',may:'vùng lông mày',mat:'vùng mắt',mui:'vùng mũi và gò má',mieng:'vùng miệng',cam:'vùng cằm',tai:'vùng tai',dau:'phần xương hai bên đầu'};
const DOI=Object.fromEntries([[297,67],[333,104],[332,103],[334,105],[282,52],[362,133],[473,468],[263,33],[453,233],[280,50],[294,64],[391,165],[322,92],[426,206],[430,210],[291,61],[432,212],[434,214]].flatMap(([a,b])=>[[a,b],[b,a]]));
const luuNien=(t,g)=>{const x=LN[t];if(!x)return null;let i=typeof x[2]==='number'?x[2]:x[3];if(g==='nu'&&typeof x[2]==='string')i=DOI[i]??i;return {ten:x[0],vung:x[1],diem:i}};

const CDN='https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.5.0',MODEL='https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task';
let may_=null;const napMay=()=>may_??=(async()=>{const V=await import(CDN+'/vision_bundle.mjs'),f=await V.FilesetResolver.forVisionTasks(CDN+'/wasm');return V.FaceLandmarker.createFromOptions(f,{baseOptions:{modelAssetPath:MODEL,delegate:'CPU'},runningMode:'IMAGE',numFaces:3,outputFacialTransformationMatrixes:true})})().catch(e=>{may_=null;throw e});
let anh=null,diem=null,so=null,luong=null,cua=null,luot=0;
const bao=(t,loai='')=>{$('cb').textContent=t;$('cb').className=loai};
const bat=k=>{$('cam').dataset.k=k};
const tatCam=()=>{luong?.getTracks().forEach(t=>t.stop());luong=null;$('vid').srcObject=null;if(cua&&!cua.closed)cua.close();cua=null};
const moMat=async nguon=>{const n=++luot;$('terr').textContent='';diem=so=null;const w=nguon.videoWidth||nguon.width,h=nguon.videoHeight||nguon.height,k=Math.min(1,1100/Math.max(w,h)),c=$('anh');c.width=Math.round(w*k);c.height=Math.round(h*k);c.getContext('2d').drawImage(nguon,0,0,c.width,c.height);anh=document.createElement('canvas');anh.width=c.width;anh.height=c.height;anh.getContext('2d').drawImage(c,0,0);tatCam();bat('anh');bao('Đang tìm gương mặt trong ảnh. Lần đầu có thể mất vài giây.');
 let M;try{M=await napMay()}catch{if(n===luot)bao('Chưa tải được bộ nhận diện gương mặt. Bạn kiểm tra mạng rồi chụp lại nhé.','loi');return}
 if(n!==luot)return;await new Promise(r=>setTimeout(r,30));let R;try{R=M.detect(anh)}catch{bao('Không đọc được ảnh này. Bạn chụp lại giúp nhé.','loi');return}
 if(n!==luot)return;const F=R.faceLandmarks;if(!F.length){bao('Chưa thấy gương mặt. Bạn chụp lại, nhìn thẳng và đủ sáng nhé.','loi');return}
 const cỡ=l=>Math.abs(l[454].x-l[234].x);let i=0;F.forEach((l,j)=>{if(cỡ(l)>cỡ(F[i]))i=j});const l=F[i],D_=doMat(l,anh.width,anh.height),mx=R.facialTransformationMatrixes[i]?.data,ngua=mx?Math.asin(Math.max(-1,Math.min(1,mx[9])))*180/Math.PI:0;
 if(cỡ(l)*anh.width<110){bao('Gương mặt hơi xa. Bạn chụp lại gần hơn nhé.','loi');return}
 if(l[10].y<0||l[152].y>1||l[234].x<0||l[454].x>1){bao('Gương mặt bị cắt mất một phần. Bạn lùi ra một chút rồi chụp lại nhé.','loi');return}
 if(Math.abs(D_.yaw)>.2||Math.abs(ngua)>20){bao('Mặt đang nghiêng hoặc cúi. Bạn nhìn thẳng vào camera rồi chụp lại nhé.','loi');return}
 diem=l;so=D_;ve($('anh'),null);bao(D_.ho>.09?'Đã nhận gương mặt. Miệng đang mở, nếu chụp lại lúc khép miệng thì kết quả sát hơn.':'Đã nhận gương mặt. Bạn điền thông tin rồi bấm Xem tướng.','tot')};
window.__moMat=moMat;
// Vẽ ba phần Tam Đình và điểm ứng với tuổi lên ảnh
const ve=(c,ln)=>{const W=anh.width,H=anh.height,x=c.getContext('2d'),P=i=>[diem[i].x*W,diem[i].y*H],fw=Math.abs(diem[454].x-diem[234].x)*W,g=Math.atan2(P(263)[1]-P(33)[1],P(263)[0]-P(33)[0]);
 if(ln){const cx=(P(234)[0]+P(454)[0])/2,cy=(P(10)[1]+P(152)[1])/2,s=Math.min(fw*1.75,W,H*.8),h=s*1.25,x0=Math.max(0,Math.min(W-s,cx-s/2)),y0=Math.max(0,Math.min(H-h,cy-h/2));c.width=640;c.height=800;x.setTransform(640/s,0,0,640/s,-x0*640/s,-y0*640/s)}else{c.width=W;c.height=H}
 x.drawImage(anh,0,0);const u=fw/100;x.lineCap='round';
 const N=P(9),Tr=P(10),tocX=N[0]+(Tr[0]-N[0])*1.85,tocY=N[1]+(Tr[1]-N[1])*1.85;[[tocX,tocY],N,P(2),P(152)].forEach(([a,b])=>{const r=fw*.62;x.beginPath();x.moveTo(a-r*Math.cos(g),b-r*Math.sin(g));x.lineTo(a+r*Math.cos(g),b+r*Math.sin(g));x.lineWidth=u*2.2;x.strokeStyle='#0008';x.stroke();x.lineWidth=u*1.1;x.strokeStyle='#f6c851';x.stroke()});
 if(ln?.diem!=null){const [a,b]=P(ln.diem);x.beginPath();x.arc(a,b,u*5,0,7);x.lineWidth=u*2;x.strokeStyle='#fff';x.stroke();x.beginPath();x.arc(a,b,u*3.4,0,7);x.fillStyle='#d3101f';x.fill()}
 x.setTransform(1,0,0,1,0,0)};
// Bật camera: thử ngay trong trang, nếu trang bị khung ngoài chặn thì mở cửa sổ nhỏ, điện thoại thì mở camera của máy
const duoc=()=>{try{const f=document.permissionsPolicy||document.featurePolicy;return f?f.allowsFeature('camera'):true}catch{return true}};
const diDong=()=>matchMedia('(pointer:coarse)').matches;
const YC={video:{facingMode:'user',width:{ideal:1280},height:{ideal:960}},audio:false};
const loiCam=()=>{tatCam();bat('cho');bao('Trình duyệt chưa cho dùng camera. Bạn bấm Cho phép khi được hỏi, hoặc chọn ảnh có sẵn.','loi')};
const cuaSo=()=>{const w=window.open('','_blank','width=560,height=700');if(!w){loiCam();return}cua=w;const d=w.document;d.open();d.write('<!DOCTYPE html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Chụp gương mặt</title><style>body{margin:0;background:#64070f;color:#fff;font:600 17px/1.5 system-ui,sans-serif;text-align:center;padding:16px}.k{position:relative;max-width:440px;margin:0 auto 14px;aspect-ratio:4/5;border-radius:14px;overflow:hidden;background:#3d0308}video{width:100%;height:100%;object-fit:cover;transform:scaleX(-1)}.k:after{content:"";position:absolute;inset:11% 19%;border:3px dashed #f6c851;border-radius:50%}button{font:700 18px system-ui,sans-serif;min-height:52px;padding:0 34px;border:0;border-radius:10px;background:#f6c851;color:#4a0509;cursor:pointer}button:disabled{opacity:.5}</style><body><div class="k"><video playsinline muted autoplay></video></div><p id="t">Bấm Cho phép để bật camera.</p><button id="c" disabled>Chụp</button></body></html>');d.close();
 w.navigator.mediaDevices.getUserMedia(YC).then(s=>{const v=d.querySelector('video');v.srcObject=s;luong=s;const b=d.getElementById('c');v.onloadeddata=()=>{b.disabled=false;d.getElementById('t').textContent='Đưa mặt vào khung, nhìn thẳng, khép miệng rồi bấm Chụp.'};v.play();b.onclick=()=>moMat(v);bao('Camera đang mở ở cửa sổ nhỏ. Bạn chụp ở đó nhé.')},()=>loiCam());bao('Đang mở camera ở cửa sổ nhỏ.')};
$('batcam').onclick=async()=>{bao('');$('terr').textContent='';tatCam();
 if(!duoc()||!navigator.mediaDevices?.getUserMedia){diDong()?$('fcam').click():cuaSo();return}
 try{luong=await navigator.mediaDevices.getUserMedia(YC);$('vid').srcObject=luong;await $('vid').play();bat('song');bao('Đưa mặt vào khung, nhìn thẳng, khép miệng rồi bấm Chụp.');napMay().catch(()=>{})}catch{diDong()?$('fcam').click():loiCam()}};
$('chup').onclick=()=>{if($('vid').videoWidth)moMat($('vid'))};
$('lai').onclick=()=>{luot++;diem=so=anh=null;bat('cho');bao('');$('batcam').click()};
$('chonanh').onclick=()=>{$('ffile').click()};
// Đọc ảnh: trình duyệt tự mở trước, không được thì nhận dạng HEIC, TIFF theo nội dung file rồi đổi ngay trên máy
const JSD='https://cdn.jsdelivr.net/npm/';
const moAnh=async b=>{const u=URL.createObjectURL(b),im=new Image();try{im.src=u;await im.decode();if(!im.width)throw 0;return im}finally{URL.revokeObjectURL(u)}};
const docAnh=async f=>{try{return await moAnh(f)}catch{}
 const d=new Uint8Array(await f.slice(0,32).arrayBuffer()),s=String.fromCharCode(...d);
 if(s.slice(4,8)==='ftyp'&&/hei[cxms]|hev[cxms]|mif1|msf1/.test(s.slice(8))){bao('Đang mở ảnh HEIC. Lần đầu có thể mất vài giây.');let H;try{H=await import(JSD+'heic-to@1.6.7/dist/heic-to.min.js')}catch{throw 'mang'}return moAnh(await H.heicTo({blob:f,type:'image/jpeg',quality:.92}))}
 if(/^(II\*\0|MM\0\*)/.test(s)){bao('Đang mở ảnh TIFF.');try{if(!self.UTIF){await import(JSD+'pako@1.0.11/dist/pako.min.js');await import(JSD+'utif2@4.1.0/UTIF.js')}}catch{throw 'mang'}
  const b=await f.arrayBuffer(),t=UTIF.decode(b).filter(x=>x.t256&&x.t257).sort((x,y)=>y.t256[0]*y.t257[0]-x.t256[0]*x.t257[0])[0];UTIF.decodeImage(b,t);const c=document.createElement('canvas');c.width=t.width;c.height=t.height;c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(UTIF.toRGBA8(t)),t.width,t.height),0,0);return c}
 throw 'loai'};
['fcam','ffile'].forEach(i=>$(i).onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const n=++luot;$('terr').textContent='';bao('Đang mở ảnh.');let im;try{im=await docAnh(f)}catch(x){if(n===luot)bao(x==='mang'?'Chưa tải được phần đọc loại ảnh này. Bạn kiểm tra mạng rồi thử lại nhé.':'Không mở được file này. Bạn chọn ảnh JPG, PNG, HEIC, WebP hoặc TIFF nhé.','loi');return}if(n===luot)await moMat(im)});

const xemTuong=(full,sinh,g)=>{const T=esc(goi(full)),k=tra(sinh,g,2027),R=docTuong(so,T),ln=luuNien(k.tuoi,g),N=R.net,v=ln&&N[ln.vung],n=x=>esc(x).replace(/giúp (anh|chị)(?= )/g,()=>'giúp '+T);
 const row=(a,b)=>`<div class="row"><h4>${a}</h4><div>${b}</div></div>`,sec=(h,b)=>`<section class="card"><h3>${h}</h3>${b}</section>`,p=x=>`<p>${x}</p>`;
 const lnT=ln?`Sách chia mỗi tuổi ứng với một bộ vị trên mặt. Năm 2027 ${T} ${k.tuoi} tuổi mụ, ứng với ${v?`<b>${ln.ten}</b>, thuộc `:''}${VT[ln.vung]}. `+(v?`Nét ở vùng này của ${T} là <b>${v[1].toLocaleLowerCase('vi')}</b>, nên phần ${v[0].toLocaleLowerCase('vi')} ở trên là phần đáng đọc kỹ nhất cho năm nay.`:'Ảnh chụp thẳng không thấy rõ vùng này, nên phần năm nay dựa chủ yếu vào sao và niên hạn.'):'';
 const saoT=k.s[1]==='Cát tinh'?'Sao tốt đỡ cho nét mặt sáng sẵn có, hợp để chủ động việc đã ấp ủ.':k.s[1]==='Hung tinh'?'Sao này nhắc đi chậm mà chắc, giữ nét mặt thư thái và lời nói nhẹ nhàng.':'Sao ở mức trung bình, giữ nhịp đều là hợp.';
 const tk=`<p class="tk">Phân tích chỉ mang tính chất tham khảo, dựa theo sách Nhân tướng học và ảnh chụp, không phải kết luận về con người hay tương lai của ${T}.</p>`;
 $('out2').innerHTML=`<div class="in"><h2>${T} ơi, đây là nét tướng của ${T}</h2>${tk}<div class="tq"><figure><canvas id="kq" role="img" aria-label="Ảnh gương mặt với ba phần Tam Đình"></canvas><figcaption>Vạch vàng chia ba phần Tam Đình.${ln?.diem!=null&&v?` Chấm đỏ là ${ln.ten}, bộ vị ứng với tuổi ${k.tuoi}.`:''} Chân tóc do máy ước lượng, tỷ lệ đã quy theo mức chung.</figcaption></figure><section class="card"><h3>Tổng thể gương mặt</h3><div class="row"><h4>Tam Đình<span>${R.dinh[0]}</span></h4><div class="td">${(d=>{const t=d.reduce((a,x)=>a+x[1],0);return d.map(x=>[x[0],x[1]/t])})([['Thượng',so.tren/.209],['Trung',so.giua/.392],['Hạ',so.duoi/.405]]).map(([a,b])=>`<i style="flex:${b.toFixed(3)}">${a}<b>${Math.round(b*100)}%</b></i>`).join('')}</div>${p(R.dinh[1])}</div><div class="row"><h4>Khuôn mặt<span>${R.mat[0]}</span></h4>${p(R.mat[1])}</div></section></div>`
 +sec('Từng nét trên gương mặt',Object.values(N).map(x=>row(`${x[0]}<span>${x[1]}</span>`,x.slice(2).map(p).join(''))).join(''))
 +sec('Ghép với vận hạn năm 2027',(ln?row('Bộ vị của tuổi',p(lnT)):'')+row(`Sao ${k.s[0]}<span>${k.s[1]}</span>`,p(saoT)+p(k.s[3]))+row(`Hạn ${k.h[0]}<span>${k.h[1]}</span>`,p(k.h[2]+'.'))+row('Cần lưu ý',p(T+' '+n(k.r[2])))+row('Điểm sáng',p(n(k.r[4])))+row('Cách tận dụng',p(n(k.r[5]))))
 +tk+`<div class="act"><button id="sang">Xem đầy đủ niên hạn</button><button id="again2" class="o">Xem cho người khác</button><button id="copy2" class="o">Sao chép kết quả</button></div></div>`;
 $('out2').hidden=false;save(full.trim(),sinh,g,k,'Xem tướng');ve($('kq'),v?ln:{});
 const chu=[`Xem tướng của ${full.trim()}`,`Tam Đình: ${R.dinh.join('. ')}`,`Khuôn mặt: ${R.mat.join('. ')}`,...Object.values(N).map(x=>`${x[0]}: ${x.slice(1).join('. ').replace(/\.\./g,'.')}`),`Năm 2027: ${k.tuoi} tuổi mụ, sao ${k.s[0]}, hạn ${k.h[0]}.`,'Phân tích chỉ mang tính chất tham khảo, dựa theo sách Nhân tướng học.'].join('\n');
 $('copy2').onclick=e=>saoChep(e.target,chu);$('sang').onclick=()=>{doi('nien');show(full,sinh,g,2027,true)};
 $('again2').onclick=()=>{xoaMau();$('out').hidden=$('out2').hidden=true;luot++;diem=so=anh=null;bat('cho');bao('');scrollTo(0,0)};
 $('out2').focus({preventScroll:true});$('out2').scrollIntoView();return k};
window.__tuong={docTuong,luuNien,LN,DOI};
