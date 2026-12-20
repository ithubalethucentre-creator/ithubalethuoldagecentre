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
q('.acc').forEach(function(a){var bt=a.querySelector('button'),pn=a.querySelector('.pn');
bt.addEventListener('click',function(){var o=bt.getAttribute('aria-expanded')==='true';bt.setAttribute('aria-expanded',!o);pn.style.maxHeight=o?0:pn.scrollHeight+'px'})});
})();
