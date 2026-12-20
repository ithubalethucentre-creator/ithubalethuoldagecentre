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
var sl=q('.sl')[0];if(sl){var tr=sl.querySelector('.tr'),its=q('.it',sl),ix=0,pv=function(){return window.innerWidth>=700?2:1},
pr=q('.ar.p')[0],nx=q('.ar.n')[0],bar=q('.bar i')[0];
function go(){var max=its.length-pv();ix=Math.max(0,Math.min(ix,max));tr.style.transform='translateX(-'+(ix*100/pv())+'%)';
pr.disabled=ix===0;nx.disabled=ix===max;bar.style.width=(100/(max+1))+'%';bar.style.marginLeft=(ix*100/(max+1))+'%'}
pr.addEventListener('click',function(){ix--;go()});nx.addEventListener('click',function(){ix++;go()});window.addEventListener('resize',go);go();
q('.tg').forEach(function(t){t.addEventListener('click',function(){var m=t.nextElementSibling,o=m.classList.toggle('show');t.textContent=o?'Show less':'Show details'})})}
})();
