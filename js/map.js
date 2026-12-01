
(function(){
  const routeDays={
    'day-1':{
      caption:'DAY 01・萬巒美食與屏東城市風景',
      origin:'雲林高鐵站',destination:'照利庭園餐廳',
      waypoints:['海鴻豬腳','萬巒吊橋','屏東縣民公園'],
      stops:[
        {name:'雲林高鐵站',detail:'09:00 集合出發',lat:23.737456,lng:120.417944,query:'高鐵雲林站'},
        {name:'海鴻豬腳',detail:'11:40 午餐',lat:22.574259,lng:120.569152,query:'海鴻豬腳 屏東縣萬巒鄉民和路16號'},
        {name:'萬巒彩繪吊橋',detail:'13:10 散步拍照',lat:22.588239,lng:120.573441,query:'萬巒吊橋 屏東縣萬巒鄉'},
        {name:'屏東縣民公園',detail:'14:30 城市綠意',lat:22.65739,lng:120.4961,query:'屏東縣民公園'},
        {name:'照利庭園餐廳',detail:'晚餐・恆春海鮮',lat:21.986653,lng:120.732683,query:'照利庭園餐廳 屏東縣恆春鎮糠林南路6號'}
      ]
    },
    'day-2':{
      caption:'DAY 02・牡丹原鄉山林與濕地生態',
      origin:'崛澤物語 GEGER Town',destination:'東源水上草原',
      waypoints:['牡丹水庫'],
      stops:[
        {name:'牡丹水庫',detail:'09:30 山湖景色',lat:22.14021,lng:120.78312,query:'牡丹水庫 屏東縣牡丹鄉'},
        {name:'東源水上草原',detail:'14:00 濕地生態',lat:22.20545,lng:120.857433,query:'東源水上草原 屏東縣牡丹鄉東源村'},
        {name:'哭泣湖',detail:'東源湖・森林步道',lat:22.20545,lng:120.857433,query:'哭泣湖 屏東縣牡丹鄉東源村'}
      ],
      lodging:{name:'崛澤物語 GEGER Town',detail:'民宿出發／返回',query:'崛澤物語 屏東縣恆春鎮龍泉路142巷8號'}
    },
    'day-3':{
      caption:'DAY 03・東港海味與大鵬灣風光',
      origin:'崛澤物語 GEGER Town',destination:'雲林高鐵站',
      waypoints:['佳珍海產餐廳','大鵬灣遊客中心'],
      stops:[
        {name:'佳珍海產餐廳',detail:'12:00 東港海鮮午餐',lat:22.468003,lng:120.45385,query:'佳珍海產餐廳 屏東縣東港鎮光復路二段47號'},
        {name:'大鵬灣遊客中心',detail:'13:20 遊湖／卡丁車',lat:22.45752,lng:120.47972,query:'大鵬灣遊客中心 屏東縣東港鎮'},
        {name:'雲林高鐵站',detail:'16:00 返程方向',lat:23.737456,lng:120.417944,query:'高鐵雲林站'}
      ],
      lodging:{name:'崛澤物語 GEGER Town',detail:'民宿退房出發',query:'崛澤物語 屏東縣恆春鎮龍泉路142巷8號'}
    }
  };

  let map=null, routeMarkers=[], activeDay='day-1', mapReady=false;
  const mapEl=document.getElementById('trip-route-map');
  const listEl=document.getElementById('route-stop-list');
  const captionEl=document.getElementById('route-map-caption');
  const allLink=document.getElementById('route-open-all');
  const gmaps=q=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q);
  const directions=(d)=>'https://www.google.com/maps/dir/?api=1&origin='+encodeURIComponent(d.origin)+'&destination='+encodeURIComponent(d.destination)+'&waypoints='+encodeURIComponent((d.waypoints||[]).join('|'))+'&travelmode=driving';

  function initMap(){
    if(!window.maplibregl||!mapEl)return false;
    if(map)return true;
    map=new maplibregl.Map({
      container:mapEl,
      style:'https://tiles.openfreemap.org/styles/liberty',
      center:[120.68,22.43],
      zoom:8.5,
      attributionControl:true,
      cooperativeGestures:true
    });
    map.addControl(new maplibregl.NavigationControl({showCompass:false}),'top-left');
    map.on('load',()=>{
      mapReady=true;
      map.addSource('trip-route-line',{type:'geojson',data:{type:'Feature',geometry:{type:'LineString',coordinates:[]},properties:{}}});
      map.addLayer({
        id:'trip-route-line',
        type:'line',
        source:'trip-route-line',
        paint:{
          'line-color':'#c17b56',
          'line-width':4,
          'line-opacity':0.9,
          'line-dasharray':[2,2]
        },
        layout:{'line-cap':'round','line-join':'round'}
      });
      renderRoute(activeDay);
      setTimeout(()=>map.resize(),120);
    });
    map.on('error',e=>{
      if(!mapReady && mapEl && !mapEl.querySelector('.map-load-note')){
        const note=document.createElement('div');
        note.className='map-load-note';
        note.textContent='地圖暫時無法載入，請確認網路連線後重新整理';
        mapEl.appendChild(note);
      }
    });
    return true;
  }

  function renderRoute(day){
    activeDay=day;
    const d=routeDays[day];
    if(!d)return;
    document.querySelectorAll('.route-day-btn').forEach(b=>{
      const on=b.dataset.routeDay===day;
      b.classList.toggle('active',on);
      b.setAttribute('aria-pressed',String(on));
    });
    captionEl.textContent=d.caption;
    allLink.href=directions(d);
    const allStops=d.stops;
    listEl.innerHTML='';
    if(d.lodging){
      const a=document.createElement('a');
      a.className='route-stop';
      a.href=gmaps(d.lodging.query);
      a.target='_blank';
      a.rel='noopener';
      a.innerHTML='<span class="route-stop-num">住</span><span class="route-stop-copy"><strong>'+d.lodging.name+'</strong><small>'+d.lodging.detail+'・點我導航</small></span><span class="route-stop-arrow">↗</span>';
      listEl.appendChild(a);
    }
    allStops.forEach((s,i)=>{
      const a=document.createElement('a');
      a.className='route-stop';
      a.href=gmaps(s.query);
      a.target='_blank';
      a.rel='noopener';
      a.innerHTML='<span class="route-stop-num">'+String(i+1).padStart(2,'0')+'</span><span class="route-stop-copy"><strong>'+s.name+'</strong><small>'+s.detail+'</small></span><span class="route-stop-arrow">↗</span>';
      listEl.appendChild(a);
    });

    if(!initMap()||!mapReady)return;

    routeMarkers.forEach(m=>m.remove());
    routeMarkers=[];
    const coords=allStops.map(s=>[s.lng,s.lat]);
    map.getSource('trip-route-line').setData({
      type:'Feature',
      geometry:{type:'LineString',coordinates:coords},
      properties:{}
    });

    allStops.forEach((s,i)=>{
      const el=document.createElement('div');
      el.className='route-marker-wrap';
      el.innerHTML='<div class="route-pin"><span>'+(i+1)+'</span></div>';
      const popup=new maplibregl.Popup({offset:28,closeButton:true})
        .setHTML('<strong>'+s.name+'</strong><br><span>'+s.detail+'</span><br><a href="'+gmaps(s.query)+'" target="_blank" rel="noopener">Google Maps 導航 ↗</a>');
      const marker=new maplibregl.Marker({element:el,anchor:'bottom'})
        .setLngLat([s.lng,s.lat])
        .setPopup(popup)
        .addTo(map);
      routeMarkers.push(marker);
    });

    if(coords.length){
      const bounds=coords.reduce((b,c)=>b.extend(c),new maplibregl.LngLatBounds(coords[0],coords[0]));
      map.fitBounds(bounds,{padding:{top:58,bottom:58,left:58,right:58},duration:650,maxZoom:12});
    }
    setTimeout(()=>map.resize(),100);
  }

  document.querySelectorAll('.route-day-btn').forEach(b=>b.addEventListener('click',()=>renderRoute(b.dataset.routeDay)));
  if('IntersectionObserver' in window){
    const observer=new IntersectionObserver(entries=>{
      if(entries.some(e=>e.isIntersecting)){
        initMap();
        renderRoute(activeDay);
        observer.disconnect();
      }
    },{rootMargin:'180px'});
    observer.observe(mapEl);
  }else{
    initMap();
    renderRoute(activeDay);
  }
})();
