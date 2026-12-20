document.documentElement.classList.add('js');
(function(){
var q=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
var b=q('.burger')[0],n=q('.nav')[0];
b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});
q('.nav a').forEach(function(a){a.addEventListener('click',function(){n.classList.remove('open')})});
q('.g').forEach(function(g){Array.prototype.forEach.call(g.children,function(c,i){c.style.setProperty('--i',i%3)})});
var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.1}):null;
q('.rv').forEach(function(el){io?io.observe(el):el.classList.add('in')});
var lb=document.createElement('div');lb.className='lb';lb.innerHTML='<button aria-label="Close">&times;</button><img alt="">';document.body.appendChild(lb);
var li=lb.querySelector('img');
function close(){lb.classList.remove('show')}
lb.addEventListener('click',close);document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
q('img.zoom').forEach(function(im){im.addEventListener('click',function(){li.src=im.src;li.alt=im.alt;lb.classList.add('show')})});
var f=q('form')[0],ok=q('.ok')[0];
f.addEventListener('submit',function(e){e.preventDefault();var good=true;
q('[required]',f).forEach(function(x){var bad=!x.value.trim();x.classList.toggle('bad',bad);if(bad)good=false});
if(!good){f.querySelector('.bad').focus();return}
var d=new URLSearchParams(new FormData(f)).toString();
fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:d}).then(function(r){if(!r.ok)throw 0;f.style.display='none';ok.classList.add('show');ok.scrollIntoView({behavior:'smooth',block:'center'})})
.catch(function(){alert('The enquiry could not be sent. Please try again, or contact us on WhatsApp.')})});
})();
