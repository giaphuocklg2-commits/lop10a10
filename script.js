const members=[
 {name:"Lư Triển",birthday:"01/01"},{name:"Mỹ Tiên",birthday:"17/01"},{name:"Ái Vy",birthday:"08/02"},{name:"Khánh Vân",birthday:"27/02"},
 {name:"Hồng Ngọc",birthday:"02/03"},{name:"Cát Tuyền",birthday:"17/03"},{name:"Quốc Bảo",birthday:"18/03"},{name:"Hồng Ân",birthday:"21/03"},
 {name:"Trung Duy",birthday:"29/03"},{name:"Cẩm Tú",birthday:"02/04"},{name:"Hải Đăng",birthday:"13/04"},{name:"Hồng Quốc",birthday:"18/04"},
 {name:"Vĩnh Thái",birthday:"01/05"},{name:"Huỳnh Trường",birthday:"13/05"},{name:"Quỳnh Như",birthday:"14/05"},{name:"Hoàng Anh",birthday:"21/05"},
 {name:"Bảo Nguyên",birthday:"29/05"},{name:"Phúc Hưng",birthday:"30/05"},{name:"Thanh Nhã",birthday:"20/06"},{name:"Nhật Hạ",birthday:"07/07"},
 {name:"Thanh Phúc",birthday:"07/07"},{name:"Nhã Kỳ",birthday:"09/07"},{name:"Gia Phước",birthday:"11/07"},{name:"Hiếu Thiên",birthday:"13/07"},
 {name:"Xuân Khánh",birthday:"17/07"},{name:"Anh Đào",birthday:"15/08"},{name:"Tấn Khang",birthday:"09/09"},{name:"Hương Trà",birthday:"13/09"},
 {name:"Ngọc Ánh",birthday:"15/09"},{name:"Mai Trang",birthday:"15/09"},{name:"Khả Ái",birthday:"21/10"},{name:"Ngọc Trúc",birthday:"25/10"},
 {name:"Khánh Ngọc",birthday:"29/10"},{name:"Hồng Phúc",birthday:"09/11"},{name:"Ngọc Lan",birthday:"11/11"},{name:"Tuấn Tú",birthday:"13/11"},
 {name:"Mỹ Duyên",birthday:"03/12"},{name:"Xuân Minh",birthday:"05/12"},{name:"Thanh Phúc",birthday:"14/12"},{name:"Minh Khôi",birthday:"27/12"}
];
const palettes=[['#073f91','#f6ad00'],['#e5232f','#073f91'],['#4fad20','#f6ad00'],['#073f91','#e5232f'],['#c98700','#4fad20']];
const pad=value=>String(value).padStart(2,'0');
const monogram=name=>name.trim().split(/\s+/).at(-1).charAt(0).toUpperCase();
const element=(tag,className,text)=>{const node=document.createElement(tag);if(className)node.className=className;if(text!==undefined)node.textContent=text;return node};

function createMemberProfile(member,index){
 const article=element('article','member-profile');
 const number=element('span','member-index',pad(index+1));
 const mono=element('span','monogram',monogram(member.name));
 const info=element('div','profile-info');
 info.append(element('h3','profile-name',member.name),element('p','birthday',member.birthday.replace('/',' / ')));
 article.append(number,mono,info);return article;
}

function createMemberSlides(){
 const host=document.querySelector('#memberSlides');
 for(let start=0,group=0;start<members.length;start+=4,group++){
  const chunk=members.slice(start,start+4);
  const section=element('section',`slide member-slide layout-${['a','b','c'][group%3]}`);
  section.tabIndex=-1;section.dataset.label=`Thành viên ${pad(group+1)}`;
  const header=element('header','member-head anim intro-1'),headCopy=element('div');
  headCopy.append(element('p','eyebrow','Meet the people'),element('h2','',`Những mảnh ghép ${pad(group+1)}`));
  header.append(headCopy,element('span','group-no',pad(group+1)));
  const layout=element('div','members-layout');
  chunk.forEach((member,offset)=>layout.append(createMemberProfile(member,start+offset)));
  layout.append(element('span','axis-mark','10A10'));
  section.append(header,layout,element('span','deco'));
  const [accent,accent2]=palettes[group%palettes.length];section.style.setProperty('--accent',accent);section.style.setProperty('--accent2',accent2);
  host.append(section);
 }
}

function fillSummary(){
 ['coverCount','overviewCount','closingCount'].forEach(id=>document.querySelector(`#${id}`).textContent=members.length);
 const wall=document.querySelector('#nameWall');members.forEach(member=>wall.append(element('span','',member.name)));
}

createMemberSlides();fillSummary();
const slides=[...document.querySelectorAll('.slide')];
const prefersReduced=matchMedia('(prefers-reduced-motion: reduce)');
let activeIndex=0,wheelLocked=false,touchStartY=0;
document.querySelector('#totalSlides').textContent=pad(slides.length);

function setActive(index){
 activeIndex=Math.max(0,Math.min(index,slides.length-1));
 slides.forEach((slide,i)=>slide.classList.toggle('is-active',i===activeIndex));
 document.querySelector('#currentSlide').textContent=pad(activeIndex+1);
 document.querySelector('#progressBar').style.width=`${(activeIndex+1)/slides.length*100}%`;
 document.querySelector('#prevSlide').disabled=activeIndex===0;
 document.querySelector('#nextSlide').disabled=activeIndex===slides.length-1;
 document.title=`${pad(activeIndex+1)} / ${pad(slides.length)} — 10A10`;
}
function goToSlide(index){
 if(index<0||index>=slides.length)return;
 setActive(index);slides[index].scrollIntoView({behavior:prefersReduced.matches?'auto':'smooth',block:'start'});
}
document.querySelector('#prevSlide').addEventListener('click',()=>goToSlide(activeIndex-1));
document.querySelector('#nextSlide').addEventListener('click',()=>goToSlide(activeIndex+1));
document.querySelector('#restart').addEventListener('click',()=>goToSlide(0));
addEventListener('wheel',event=>{
 event.preventDefault();
 if(wheelLocked||Math.abs(event.deltaY)<8)return;
 wheelLocked=true;goToSlide(activeIndex+(event.deltaY>0?1:-1));setTimeout(()=>wheelLocked=false,800);
},{passive:false});
addEventListener('keydown',event=>{
 if(['ArrowDown','PageDown',' '].includes(event.key)){event.preventDefault();goToSlide(activeIndex+1)}
 if(['ArrowUp','PageUp'].includes(event.key)){event.preventDefault();goToSlide(activeIndex-1)}
 if(event.key==='Home'){event.preventDefault();goToSlide(0)}
 if(event.key==='End'){event.preventDefault();goToSlide(slides.length-1)}
});
addEventListener('touchstart',event=>touchStartY=event.changedTouches[0].clientY,{passive:true});
addEventListener('touchend',event=>{const distance=touchStartY-event.changedTouches[0].clientY;if(Math.abs(distance)>55)goToSlide(activeIndex+(distance>0?1:-1))},{passive:true});
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting&&entry.intersectionRatio>.6)setActive(slides.indexOf(entry.target))}),{threshold:.6});
slides.forEach(slide=>observer.observe(slide));setActive(0);
