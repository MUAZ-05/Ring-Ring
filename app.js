// Demo login only: anyone can read these files, so this does not protect the data.
const USER='admin', PASS='ringring123';
const page=document.body.dataset.page, $=id=>document.getElementById(id);
const esc=v=>String(v??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const rm=v=>'RM '+Number(v).toLocaleString('en-MY',{minimumFractionDigits:2});
const find=(list,key,val)=>DB[list].find(x=>x[key]===val)||{};
const box=(label,value)=>`<div class="col-sm-6 col-lg-4"><div class="box">${esc(label)}<strong>${esc(value)}</strong></div></div>`;
const row=cells=>'<tr>'+cells.map(c=>`<td>${c}</td>`).join('')+'</tr>';
const today=new Date().toLocaleDateString('en-CA');

if(['dashboard','orders','clients'].includes(page) && !sessionStorage.getItem('admin')) location.replace('login.html');
if($('logout')) $('logout').onclick=()=>{sessionStorage.removeItem('admin');location.href='index.html'};

if(page==='index') $('services').innerHTML=DB.services.map(s=>box(s.Service_Name,rm(s.Service_Price))).join('');

if(page==='login') $('login').onsubmit=e=>{
  e.preventDefault();
  if($('u').value===USER && $('p').value===PASS){sessionStorage.setItem('admin','1');location.href='dashboard.html'}
  else $('err').textContent='Wrong username or password.';
};

if(page==='dashboard'){
  const b=DB.bookings;
  $('stats').innerHTML=box('Total orders',b.length)+box('Upcoming events',b.filter(x=>x.Booking_Date>=today).length)+box('Total sales',rm(b.reduce((s,x)=>s+Number(x.Total_Amount),0)));
  const m={};
  [...b].sort((a,c)=>a.Booking_Date.localeCompare(c.Booking_Date)).forEach(x=>{const k=x.Booking_Date.slice(0,7);m[k]=(m[k]||0)+Number(x.Total_Amount)});
  if(window.Chart) new Chart($('chart'),{type:'bar',data:{labels:Object.keys(m),datasets:[{label:'Sales (RM)',data:Object.values(m),backgroundColor:'#3b1446'}]},options:{maintainAspectRatio:false}});
}

if(page==='orders'){
  const draw=()=>{
    const q=$('q').value.toLowerCase(), w=$('when').value;
    const html=DB.bookings.filter(b=>{
      const text=[b.Booking_ID,b.Event_Location,find('clients','Client_ID',b.Client_ID).Client_Name].join(' ').toLowerCase();
      return text.includes(q) && (!w || (w==='Upcoming')===(b.Booking_Date>=today));
    }).sort((a,c)=>c.Booking_Date.localeCompare(a.Booking_Date)).map(b=>{
      const items=DB.booking_details.filter(d=>d.Booking_ID===b.Booking_ID)
        .map(d=>esc(find('services','Service_ID',d.Service_ID).Service_Name)+' × '+esc(d.Quantity)).join('<br>');
      return row([esc(b.Booking_ID),esc(b.Booking_Date),esc(find('clients','Client_ID',b.Client_ID).Client_Name),esc(b.Event_Location),items||'Not recorded',esc(find('staffs','Staff_ID',b.Staff_ID).Staff_Name),rm(b.Total_Amount)]);
    }).join('');
    $('rows').innerHTML=html||'<tr><td colspan="7">No orders match. Try another search.</td></tr>';
  };
  $('q').oninput=$('when').onchange=draw; draw();
}

if(page==='clients') $('rows').innerHTML=DB.clients.map(c=>row([c.Client_ID,c.Client_Name,c.Client_Phone,c.Client_Email,c.Client_Address].map(esc).concat(DB.bookings.filter(b=>b.Client_ID===c.Client_ID).length))).join('');
