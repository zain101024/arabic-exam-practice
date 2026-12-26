'use strict';
const papers=[
  {title:'قبل الاجتماع',items:[
    ['رفع المورد السعر قبل التجديد. ما أفضل خطوة للتحضير؟',['قبول السعر فورًا','مقارنة عروض بديلة بنفس المواصفات','الانسحاب دون مراجعة'],1,'المقارنة العادلة تشمل المواصفات ومواعيد التسليم والتكاليف.'],
    ['يشترط العميل توصيلًا في موعد أبكر. ما السؤال الذي يكشف مصلحته؟',['ما الذي سيتوقف عند تأخر الشحنة؟','هل ترفض السعر؟','من وافق على الطلب؟'],0,'معرفة سبب الموعد تساعد في اقتراح تسليم جزئي.'],
    ['أي بديل يمكن الاعتماد عليه إذا فشلت المفاوضات؟',['خصم متوقع بلا اتفاق','وعد مجهول الموعد','عرض مكتوب من مورد يستطيع التسليم'],2,'البديل القابل للتنفيذ يفيد في تحديد متى تتوقف عن التفاوض.'],
    ['لديك ميزانية قصوى. ما الذي يجب أن يدخل فيها؟',['سعر الوحدة فقط','تكلفة الشراء والنقل والتركيب','النقل فقط'],1,'قارن التكلفة الكاملة في كل عرض.']
  ],case:'المورد يريد زيادة السعر وأنت تحتاج إلى تسليم مبكر. اكتب عرضًا مشروطًا وبديلًا إذا تعذر الاتفاق.',answer:'حدّد الكمية والتاريخ، واربط قبول الزيادة بتسليم دفعة مبكرة. قارن تكلفة البديل قبل القرار.'},
  {title:'أثناء التفاوض',items:[
    ['اختلف الطرفان على معنى التسليم. ما الخطوة التالية؟',['مضاعفة الخصم','تحديد المكان والتاريخ ومعيار الاستلام','تأجيل كتابة الاتفاق'],1,'تحديد معايير قابلة للقياس يقلل اختلاف التفسير.'],
    ['أي صيغة تعبّر عن تنازل مشروط؟',['نخفض السعر إذا زادت الكمية','نقبل كل الشروط','سنحاول لاحقًا'],0,'تربط هذه الصيغة منفعة الطرف الآخر بمقابل واضح.'],
    ['طلب الطرف الآخر استراحة لمراجعة الأرقام. كيف تستفيد منها؟',['تغيير الأرقام سرًا','إلغاء اللقاء','مراجعة الافتراضات وتسجيل نقاط الاتفاق'],2,'مراجعة موقفك تمنع تكرار النقاش.'],
    ['ما الذي يجعل محضر الاتفاق قابلًا للمتابعة؟',['عبارات الترحيب','اسم المسؤول والموعد ومؤشر الإنجاز','تفاصيل غير مرتبطة بالقرار'],1,'المسؤول والموعد ومعيار الإنجاز يتيحون التحقق من التنفيذ.']
  ],case:'اختلف فريقان على جودة شحنة. اقترح طريقة مشتركة للتحقق من الجودة وتاريخًا للرد.',answer:'اتفقا على عينة ومعيار فحص محدد ومسؤول ومهلة للرد، ثم دوّنا الإجراء عند وجود خلل.'}
];
function scoreExam(items,answers){
  const results=items.map((q,k)=>answers[k]==null?'missing':answers[k]===q[2]?'correct':'wrong');
  return {score:2*results.filter(v=>v==='correct').length,max:2*items.length,missing:results.filter(v=>v==='missing').length,results};
}
if(typeof module==='object')module.exports={scoreExam,papers};
if(typeof document!=='undefined'){
  const nav=document.querySelector('nav'),main=document.querySelector('main');
  document.getElementById('print').onclick=()=>window.print();
  function select(j){
    [...main.children].forEach((node,k)=>{node.hidden=k!==j;nav.children[k].setAttribute('aria-pressed',String(j===k));});
  }
  const make=(tag,text='')=>{const x=document.createElement(tag);x.textContent=text;return x;};
  papers.forEach((paper,j)=>{
    const tab=make('button',paper.title);
    tab.onclick=()=>select(j);nav.insertBefore(tab,nav.lastElementChild);
    const panel=make('article'),form=make('form'),result=make('output'),meter=make('progress'),hints=[];
    meter.max=paper.items.length;meter.value=0;meter.setAttribute('aria-label','عدد الأسئلة المجاب عنها');
    main.append(panel);panel.append(make('h2',paper.title),form);
    form.append(meter);
    paper.items.forEach(([prompt,options],i)=>{
      const box=make('fieldset');box.append(make('legend',(i+1)+' · '+prompt));
      options.forEach((choice,k)=>{
        const label=make('label'),input=make('input');
        input.type='radio';input.name='q'+i;input.value=k;
        label.append(input,' ',choice);box.append(label);
      });
      const hint=make('aside');hint.hidden=true;hints.push(hint);box.append(hint);form.append(box);
    });
    const submit=make('button','احسب الدرجة'),reset=make('button','إعادة المحاولة'),area=make('textarea'),guide=make('details');
    reset.type='reset';area.rows=4;area.setAttribute('aria-label',paper.case);guide.append(make('summary','نقاط للمراجعة الذاتية'),make('p',paper.answer));
    form.append(submit,reset,result,make('h3','تطبيق عملي'),make('p',paper.case),area,guide);
    const resetScore=()=>{hints.forEach(x=>x.hidden=true);result.textContent='';};
    form.onreset=()=>{resetScore();meter.value=0;guide.open=false;};
    form.onchange=e=>{if(e.target.type==='radio'){resetScore();meter.value=form.querySelectorAll('input:checked').length;}};
    form.onsubmit=e=>{
      e.preventDefault();
      const answers=paper.items.map((_,k)=>{const v=form.elements['q'+k].value;return v===''?null:Number(v);});
      const r=scoreExam(paper.items,answers);
      result.textContent='درجتك '+r.score+' من '+r.max+' · بدون إجابة '+r.missing;
      hints.forEach((x,i)=>{
        const q=paper.items[i],ok=r.results[i]==='correct';x.hidden=false;x.dataset.ok=ok;
        x.textContent=(ok?'صح. ':answers[i]==null?'لم تُجب. ':'راجع اختيارك. ')+q[1][q[2]]+' — '+q[3];
      });
    };
  });
  select(0);
}
