const pages = {
  overview:{title:"نظرة عامة",desc:"تابع رحلتك التعليمية ومهاراتك ومشاريعك من مكان واحد.",cards:[]},
  paths:{title:"مسارات التعلم",desc:"اختر المسار المناسب لمستواك، وتقدم وفق خطة تعليمية واضحة.",cards:[["◉","أساسيات تحليل البيانات","مفاهيم البيانات، جودة البيانات، الإحصاء الوصفي، ومؤشرات الأداء.","ابدأ المسار"],["X","Excel للتحليل","تنظيم البيانات، الدوال، Pivot Table، والتقارير التفاعلية.","استكشف المنهج"],["⟳","Power Query","استيراد البيانات وتنظيفها وتحويلها ودمجها وتحديثها.","استكشف المنهج"],["▦","Power Pivot","نمذجة البيانات والعلاقات والمقاييس ومؤشرات الأداء.","استكشف المنهج"],["ƒx","DAX","بناء المقاييس وفهم سياق الصف والتصفية ودوال التحليل.","استكشف المنهج"],["▥","Power BI","إعداد البيانات والنمذجة والتصور والنشر والإدارة.","استكشف المنهج"]]},
  excel:{title:"أكاديمية Excel",desc:"من تنظيم البيانات إلى التحليل المتقدم وبناء التقارير.",cards:[["▦","تنظيم البيانات","الجداول الذكية، الفرز، التصفية، التحقق من صحة البيانات.","فتح الوحدات"],["ƒx","الدوال والمعادلات","الدوال المنطقية والبحث والنصوص والتاريخ والإحصاء.","فتح الوحدات"],["▤","Pivot Table","تلخيص البيانات وتحليلها والتجميع والتصفية.","فتح الوحدات"],["▥","التقارير ولوحات التحكم","المخططات والمؤشرات والتقارير التفاعلية.","فتح الوحدات"]]},
  query:{title:"مختبر Power Query",desc:"تعلم تجهيز البيانات وتنظيفها وتحويلها بطريقة قابلة للتكرار.",cards:[["⇩","الاتصال بمصادر البيانات","Excel وCSV والمجلدات ومصادر البيانات الأخرى.","فتح الدروس"],["✧","تنظيف البيانات","القيم الفارغة والأخطاء والتكرارات والنصوص والتواريخ.","فتح الدروس"],["⇄","تحويل ودمج البيانات","تقسيم الأعمدة وMerge وAppend وPivot وUnpivot.","فتح الدروس"],["⟳","الأتمتة والأداء","التحديث والمعلمات ومبادئ لغة M وتحسين الأداء.","فتح الدروس"]]},
  pivot:{title:"أكاديمية Power Pivot",desc:"ابنِ نماذج بيانات مترابطة وحلّل أكثر من جدول بكفاءة.",cards:[["▦","نموذج البيانات","Fact وDimension وStar Schema.","فتح الدروس"],["↔","العلاقات","المفاتيح والعلاقات واتجاه التصفية.","فتح الدروس"],["Σ","المقاييس والأعمدة","Measures وCalculated Columns وKPIs.","فتح الدروس"]]},
  dax:{title:"أكاديمية DAX",desc:"تعلم لغة المقاييس والحسابات المستخدمة في نماذج البيانات.",cards:[["ƒx","أساسيات DAX","الصيغ وأنواع الحسابات والدوال الأساسية.","فتح الدروس"],["◎","سياق الحساب","Row Context وFilter Context وCALCULATE.","فتح الدروس"],["◷","تحليل الزمن","مقارنة الفترات والتراكم والتحليل الزمني.","فتح الدروس"]]},
  bi:{title:"أكاديمية Power BI",desc:"حوّل البيانات إلى تقارير تفاعلية وشارك الرؤى بوضوح.",cards:[["⇩","إعداد البيانات","الاتصال بالمصادر والتحويل في Power Query.","فتح الدروس"],["▦","نمذجة البيانات","العلاقات والجداول والمقاييس وDAX.","فتح الدروس"],["◫","التصور والتحليل","الرسوم والتفاعلات وDrill Through وBookmarks.","فتح الدروس"],["☁","النشر والإدارة","Power BI Service والتحديث والأمان والصلاحيات.","فتح الدروس"]]},
  lab:{title:"مختبر البيانات",desc:"مساحة تدريبية لتطبيق خطوات التحليل على ملفات واقعية.",cards:[["⇧","ملفات التدريب","ملفات خام للتنزيل والتطبيق.","قريباً"],["⌕","تحديات تنظيف البيانات","اكتشف الأخطاء ونظّف البيانات بنفسك.","قريباً"],["✓","تحقق من النتائج","قارن نتائجك بمعايير الحل والتقييم.","قريباً"]]},
  projects:{title:"المشاريع العملية",desc:"مشاريع متعددة المجالات لبناء خبرة تطبيقية قابلة للعرض.",cards:[["♙","الموارد البشرية","تحليل الموظفين والحضور والإجازات.","قريباً"],["▤","إدارة المخزون","تحليل الأصناف والكميات وحركة المخزون.","قريباً"],["◷","العمليات والإنتاجية","تحليل الأداء والوقت ومؤشرات التشغيل.","قريباً"],["▧","الاستبيانات","تنظيف الردود وتحليل النتائج وعرضها.","قريباً"],["₤","الميزانيات والمصروفات","تصنيف المصروفات ومقارنة الخطط بالنتائج.","قريباً"],["◈","مشروع شامل","مشروع يربط الأدوات من المصدر إلى التقرير.","قريباً"]]},
  tests:{title:"الاختبارات والتقييمات",desc:"قيّم فهمك قبل الانتقال إلى المستوى التالي.",cards:[["◉","تقييم تحديد المستوى","تعرف إلى المهارات التي تتقنها وما تحتاج إلى تعلمه.","قريباً"],["✓","اختبارات الوحدات","اختبارات قصيرة بعد كل مجموعة دروس.","قريباً"],["♜","اختبار تطبيقي","نفّذ مهمة تحليلية باستخدام البيانات والأدوات.","قريباً"]]},
  dictionary:{title:"قاموس المصطلحات",desc:"مرجع عربي مبسط للمصطلحات التقنية مع أمثلة توضيحية.",cards:[["A","مصطلحات تحليل البيانات","مصدر البيانات، السجل، الحقل، المؤشر، العينة وغيرها.","قريباً"],["X","مصطلحات Excel","الدوال والجداول والمراجع والمخططات.","قريباً"],["ƒx","مصطلحات DAX وPower BI","المقياس والسياق والنموذج والتصور.","قريباً"]]},
  achievements:{title:"الإنجازات والشهادات",desc:"تابع إنجازاتك وشهادات إتمام المسارات بعد استيفاء متطلباتها.",cards:[["✧","شارات المهارات","إنجازات مرتبطة بإتقان مهارات محددة.","قريباً"],["▣","شهادات إتمام","شهادات داخلية بعد إكمال المسارات ومتطلباتها.","قريباً"]]},
  help:{title:"مركز المساعدة",desc:"إرشادات استخدام المنصة والإجابات عن الأسئلة الشائعة.",cards:[["?","كيف أبدأ؟","دليل اختيار المسار ومتابعة الدروس.","قريباً"],["⌁","الدعم الفني","الإبلاغ عن مشكلة أو اقتراح تحسين.","قريباً"]]}
};
const toast=document.getElementById('toast');
let toastTimer;
function showToast(msg){toast.textContent=msg;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2600)}
function openPage(key){
  const data=pages[key]||pages.overview;
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  if(key==='overview'){document.getElementById('page-overview').classList.add('active')}
  else{
    document.getElementById('page-generic').classList.add('active');
    document.getElementById('genericTitle').textContent=data.title;
    document.getElementById('genericDesc').textContent=data.desc;
    const holder=document.getElementById('genericCards');holder.innerHTML='';
    data.cards.forEach(c=>{const el=document.createElement('article');el.className='generic-card';el.innerHTML=`<div class="card-symbol">${c[0]}</div><h3>${c[1]}</h3><p>${c[2]}</p><button type="button">${c[3]} ←</button>`;el.querySelector('button').addEventListener('click',()=>showToast('سيتم تجهيز محتوى هذا القسم ضمن مراحل بناء المنصة.'));holder.appendChild(el)});
  }
  document.getElementById('crumbTitle').textContent=data.title;
  document.querySelectorAll('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.page===key));
  document.getElementById('sidebar').classList.remove('open');
  window.scrollTo({top:0,behavior:'smooth'});
}
document.querySelectorAll('[data-page]').forEach(el=>el.addEventListener('click',()=>openPage(el.dataset.page)));
document.getElementById('menuBtn').addEventListener('click',()=>document.getElementById('sidebar').classList.toggle('open'));
document.getElementById('searchInput').addEventListener('keydown',e=>{if(e.key==='Enter'){const q=e.target.value.trim();if(!q)return;const match=Object.entries(pages).find(([k,v])=>v.title.includes(q)||v.desc.includes(q));if(match)openPage(match[0]);else showToast('لم نعثر على قسم مطابق. جرّب كلمة أخرى.')}});
document.querySelector('.icon-btn').addEventListener('click',()=>showToast('لا توجد إشعارات جديدة حالياً.'));
