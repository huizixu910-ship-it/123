const works=[
  {title:'把市場的聲音，做成一張地方名片',author:'林予安・張宇晴',year:'2025',category:'地方創生',description:'南苗市場品牌再造計畫',image:'photo-1555529669-e69e7aa0ba9a',tone:'center'},
  {title:'一日茶席：山線的慢生活提案',author:'陳品妤',year:'2025',category:'品牌設計',description:'以三義木雕與茶席為靈感',image:'photo-1544787219-7f47ccb76574',tone:'center'},
  {title:'阿婆的藍染衣櫃',author:'黃子芸・吳冠廷',year:'2024',category:'影像敘事',description:'客庄藍染技藝紀錄短片',image:'photo-1529139574466-a303027c1d8b',tone:'center'},
  {title:'客家話，今天也要好好說',author:'鄭凱文',year:'2024',category:'數位內容',description:'讓客語走進日常的社群企劃',image:'photo-1498050108023-c5249f4df085',tone:'center'},
  {title:'山裡的郵差：獅潭散步地圖',author:'徐芷涵・劉家銘',year:'2023',category:'地方創生',description:'與返鄉青年共同完成的散策指南',image:'photo-1470770841072-f978cf4d019e',tone:'center'},
  {title:'日常器所：舊木的新生',author:'蔡承恩',year:'2023',category:'品牌設計',description:'苑裡藺草與木作的品牌提案',image:'photo-1490312278390-ab64016e0aa9',tone:'center'},
  {title:'在海風裡想起你',author:'李書妍・周映彤',year:'2022',category:'影像敘事',description:'通霄海線的聲音採集計畫',image:'photo-1473116763249-2faaef81ccda',tone:'center'},
  {title:'苗栗散步俱樂部',author:'王柏鈞',year:'2022',category:'數位內容',description:'發現巷弄日常的互動式地圖',image:'photo-1519608487953-e999c86e7455',tone:'center'}
];
const grid=document.querySelector('#work-grid');
const search=document.querySelector('#search');
const yearFilter=document.querySelector('#year-filter');
const categoryFilter=document.querySelector('#category-filter');
const empty=document.querySelector('#empty-state');
const count=document.querySelector('#result-count');
function renderWorks(){
  const query=search.value.trim().toLowerCase();
  const filtered=works.filter(work=>{
    const matchesQuery=[work.title,work.author,work.description,work.category,work.year].join(' ').toLowerCase().includes(query);
    return matchesQuery&&(yearFilter.value==='all'||work.year===yearFilter.value)&&(categoryFilter.value==='all'||work.category===categoryFilter.value);
  });
  count.textContent=`找到 ${filtered.length} 件作品`;
  empty.hidden=filtered.length>0;
  grid.innerHTML=filtered.map(work=>`<article class="work-card" tabindex="0" aria-label="${work.title}，${work.author}，${work.year}年"><div class="work-image" style="background-image:url('https://images.unsplash.com/${work.image}?auto=format&fit=crop&w=720&q=82')"></div><div class="work-meta"><span>${work.year} 屆</span><span class="tag">${work.category}</span></div><h3>${work.title}</h3><p>${work.author} ／ ${work.description}</p></article>`).join('');
}
[search,yearFilter,categoryFilter].forEach(control=>control.addEventListener('input',renderWorks));
document.querySelector('.menu-toggle').addEventListener('click',event=>{
  const button=event.currentTarget;
  const nav=document.querySelector('.main-nav');
  const open=nav.classList.toggle('open');
  button.setAttribute('aria-expanded',String(open));
});
document.querySelectorAll('.main-nav a').forEach(link=>link.addEventListener('click',()=>{
  document.querySelector('.main-nav').classList.remove('open');
  document.querySelector('.menu-toggle').setAttribute('aria-expanded','false');
}));
renderWorks();
