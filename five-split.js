/* 焕燃星许坦东街店：五分化训练覆盖层 */
(()=>{
  const HUANRAN='唤燃星24小时·许坦东街店';
  const treadmillCardio=(main,alternative)=>`跑步机坡度走（总计40–45分钟）：前5分钟速度4.2–4.6km/h、坡度0–2%热身；中间30–35分钟${main}；最后5分钟速度3.5–4.2km/h、坡度0%整理。强度保持能说短句、主观用力4–6/10。替代方案：${alternative}`;
  const splitPlans=[
    {
      type:'训练1：胸',title:'胸部训练',
      cardio:treadmillCardio('速度4.8–5.6km/h、坡度5–9%','爬楼机10–15分钟（约45–60步/分钟）＋跑步机平路或低坡30分钟，合计40–45分钟。'),
      ex:[
        ['挂片式上斜推胸',4,'8–10',['插片式上斜推胸','上斜史密斯卧推','上斜哑铃卧推']],
        ['挂片式平板推胸',4,'8–10',['插片式平板推胸','平板史密斯卧推','哑铃卧推']],
        ['宽角度推胸机',3,'10–12',['下斜推胸机','平板推胸机（轻重量）','器械双杠臂屈伸']],
        ['蝴蝶机夹胸',3,'12–15',['一体式夹胸飞鸟','绳索夹胸','哑铃飞鸟']],
        ['下斜推胸机',3,'10–12',['宽角度推胸机','挂片式平板推胸','器械双杠臂屈伸']],
        ['绳索夹胸',3,'12–15',['一体式夹胸飞鸟','蝴蝶机夹胸（轻重量）','哑铃飞鸟']],
        ['俯卧撑（可选）',2,'接近力竭前2次',['跪姿俯卧撑','宽角度推胸机（轻重量）','跳过这项']],
        ['上斜哑铃卧推（加练）',3,'10–12',['上斜史密斯卧推','插片式上斜推胸','挂片式上斜推胸（轻重量）']],
        ['单臂绳索夹胸（加练）',3,'12–15',['一体式夹胸飞鸟','蝴蝶机夹胸（轻重量）','跳过这项']]
      ]
    },
    {
      type:'训练2：背',title:'背部训练',
      cardio:treadmillCardio('速度4.8–5.6km/h、坡度5–9%','爬楼机10–15分钟（约45–60步/分钟）＋跑步机低坡30分钟，合计40–45分钟。'),
      ex:[
        ['分动式高位下拉',4,'8–10',['双手一体式高位下拉','单臂高位下拉','高位下拉机']],
        ['Flex胸托划船',4,'8–10',['分动式划船','器械坐姿划船','低位绳索划船']],
        ['单臂高位下拉',3,'10–12',['分动式高位下拉','单臂绳索下拉','双手一体式高位下拉']],
        ['轨道式俯身划船',3,'10–12',['飞机拉背机','分动式划船','胸托T杠划船']],
        ['飞机拉背机',3,'10–12',['轨道式俯身划船','Flex胸托划船','单臂器械划船']],
        ['直臂下压',3,'12–15',['单臂绳索下拉','轻重量高位下拉','双手一体式高位下拉']],
        ['分动式划船',3,'10–12',['Flex胸托划船','器械坐姿划船','低位绳索划船']],
        ['反向蝴蝶机（可选）',3,'12–15',['一体式后束飞鸟','绳索面拉','俯身哑铃飞鸟']],
        ['双手一体式高位下拉（加练）',3,'10–12',['分动式高位下拉','单臂高位下拉','高位下拉机']],
        ['单臂器械划船（加练）',3,'10–12',['分动式划船','单臂哑铃划船','低位绳索划船']]
      ]
    },
    {
      type:'训练3：腿',title:'腿部训练',
      cardio:'跑步机低坡走（总计40–45分钟）：前5分钟速度3.8–4.2km/h、坡度0%热身；中间30–35分钟速度4.0–4.8km/h、坡度0–3%；最后5分钟速度3.5–4.0km/h、坡度0%整理。腿部明显发软时全程平路；膝、髋或踝疼痛、眩晕时立即停止，不用硬凑时长。',
      ex:[
        ['哈克深蹲机',4,'8–10',['45度倒蹬机','斜蹲机','史密斯深蹲']],
        ['45度倒蹬机',4,'10–12',['哈克深蹲机（轻重量）','斜蹲机','史密斯深蹲']],
        ['坐姿腿弯举机',3,'10–12',['俯卧腿弯举机','站姿单腿弯举机','哑铃罗马尼亚硬拉']],
        ['腿屈伸机',3,'10–15',['单腿腿屈伸','45度倒蹬机（轻重量）','哈克深蹲机（轻重量）']],
        ['器械臀推机',3,'8–12',['史密斯臀推','杠铃臀推','臀外展机']],
        ['臀外展机',3,'12–20',['站姿髋外展机','器械臀推机（轻重量）','徒手侧向走']],
        ['俯卧腿弯举机',3,'10–12',['坐姿腿弯举机','哑铃罗马尼亚硬拉','单腿腿弯举']],
        ['臀内收机（可选）',3,'12–20',['站姿髋内收','宽站距倒蹬（轻重量）','相扑深蹲']],
        ['腿举机提踵（可选）',3,'12–20',['史密斯提踵','徒手提踵','台阶提踵']],
        ['斜蹲机（加练）',3,'10–12',['哈克深蹲机（轻重量）','45度倒蹬机（轻重量）','史密斯深蹲']]
      ]
    },
    {
      type:'训练4：肩',title:'肩部训练',
      cardio:treadmillCardio('速度4.8–5.6km/h、坡度5–9%','爬楼机10–15分钟（约45–60步/分钟）＋跑步机低坡30分钟，合计40–45分钟。'),
      ex:[
        ['挂片式推肩机',4,'8–10',['插片式推肩机','坐姿肩推机','史密斯肩推']],
        ['坐姿侧平举机',4,'12–15',['挂片式飞肩机','单臂绳索侧平举','哑铃侧平举']],
        ['反向蝴蝶机',4,'12–15',['一体式后束飞鸟','绳索面拉','俯身哑铃飞鸟']],
        ['插片式推肩机',3,'10–12',['挂片式推肩机','坐姿哑铃肩推','史密斯肩推']],
        ['挂片式飞肩机',3,'12–15',['坐姿侧平举机','单臂绳索侧平举','哑铃侧平举']],
        ['绳索面拉',3,'12–15',['反向蝴蝶机','一体式后束飞鸟','俯身哑铃飞鸟']],
        ['单臂绳索侧平举',3,'12–15',['坐姿侧平举机','挂片式飞肩机','哑铃侧平举']],
        ['一体式后束飞鸟（可选）',3,'12–15',['反向蝴蝶机','绳索面拉','俯身哑铃飞鸟']],
        ['哑铃侧平举（加练）',3,'12–15',['坐姿侧平举机','挂片式飞肩机','单臂绳索侧平举']]
      ]
    },
    {
      type:'训练5：手臂',title:'手臂训练｜二头＋三头',
      cardio:treadmillCardio('速度4.8–5.6km/h、坡度5–9%','爬楼机10–15分钟（约45–60步/分钟）＋跑步机低坡30分钟，合计40–45分钟。'),
      ex:[
        ['坐姿臂屈伸机',4,'8–12',['绳索下压','器械双杠臂屈伸','单臂绳索下压']],
        ['牧师凳弯举机',4,'8–12',['坐姿弯举机','绳索弯举','哑铃弯举']],
        ['绳索下压',3,'10–15',['坐姿臂屈伸机','器械双杠臂屈伸','单臂绳索下压']],
        ['绳索弯举',3,'10–12',['牧师凳弯举机','坐姿弯举机','哑铃弯举']],
        ['绳索过顶臂屈伸',3,'10–12',['坐姿臂屈伸机','仰卧哑铃臂屈伸','单臂绳索过顶伸展']],
        ['哑铃锤式弯举',3,'10–12',['绳索锤式弯举','弯举机中立握','交替哑铃弯举']],
        ['器械双杠臂屈伸',3,'10–12',['坐姿臂屈伸机','绳索下压','单臂绳索下压']],
        ['坐姿弯举机',3,'10–12',['牧师凳弯举机','绳索弯举','交替哑铃弯举']],
        ['单臂绳索下压（可选）',3,'12–15',['绳索下压','坐姿臂屈伸机','器械双杠臂屈伸']],
        ['单臂绳索弯举（可选）',3,'12–15',['绳索弯举','坐姿弯举机','交替哑铃弯举']]
      ]
    },
    {
      type:'恢复训练',title:'恢复训练 / 无痛替换',
      cardio:'跑步机轻松走（总计40–45分钟）：速度3.8–4.8km/h、坡度0–2%，保持能完整说话。如果今天状态差或任何不适加重，可降低速度、改平路或提前停止。',
      ex:[
        ['腿屈伸机（轻重量）',3,'12–15',['坐姿腿弯举机（轻重量）','臀外展机','徒手深蹲']],
        ['臀外展机',3,'12–15',['臀内收机','站姿髋外展机','徒手臀桥']],
        ['反向蝴蝶机（轻重量）',3,'12–15',['绳索面拉','一体式后束飞鸟','跳过这项']],
        ['死虫式',3,'每侧10',['鸟狗式','平板支撑','Pallof抗旋转']],
        ['器械卷腹（轻重量）',3,'12–15',['垂直举腿','绳索卷腹','平板支撑']],
        ['徒手提踵',3,'15–20',['腿举机提踵','台阶提踵','跳过这项']],
        ['轻松拉伸与呼吸',1,'5分钟',['平路慢走','无痛动态活动','跳过这项']]
      ]
    },
    {
      type:'自由训练',title:'完全自由训练',
      cardio:'力量训练后完成40–45分钟有氧：优先跑步机速度4.2–5.4km/h、坡度0–8%；也可爬楼机10–15分钟＋跑步机30分钟。保持能说短句，疼痛、胸闷或眩晕时立即停止。',
      ex:[
        ['自定义动作1',3,'自定',['挂片式上斜推胸','分动式高位下拉','哈克深蹲机']],
        ['自定义动作2',3,'自定',['Flex胸托划船','坐姿腿弯举机','坐姿臂屈伸机']],
        ['自定义动作3',3,'自定',['蝴蝶机夹胸','绳索下压','挂片式推肩机']],
        ['自定义动作4',3,'自定',['坐姿侧平举机','器械臀推机','反向蝴蝶机']],
        ['自定义动作5',3,'自定',['绳索弯举','腿屈伸机','器械卷腹']],
        ['自定义动作6（可跳过）',3,'自定',['单臂高位下拉','绳索面拉','臀外展机']],
        ['自定义动作7（可跳过）',3,'自定',['坐姿弯举机','器械双杠臂屈伸','垂直举腿']]
      ]
    }
  ];

  const splitWarmups=[
    {title:'胸部专项热身｜约10–12分钟',steps:[['跑步机全身升温','5分钟','速度4.0–5.0km/h、坡度0–2%；身体微微发热即可。'],['肩胛与胸椎动态活动','每项8–10次','肩绕环、肩胛前伸后收、站姿胸椎旋转；动作慢。'],['肩袖与推举激活','1–2轮','龙门架单臂外旋每侧12次＋靠墙滑手10次；肩前侧必须无痛。'],['第一项推胸递增热身','2–3组','很轻重量×15；约正式重量50%×8–10；需要时约70%×3–5。'],['第二项推胸试轨迹','1组×10次','用轻重量调整座椅和轨迹，不舒服就直接换备选。']]},
    {title:'背部专项热身｜约10–12分钟',steps:[['跑步机全身升温','5分钟','速度4.0–5.0km/h、坡度0–2%；手臂自然摆动。'],['肩胛与胸椎动态活动','每项8–10次','肩绕环、胸椎旋转和肩胛下沉，不猛甩手臂。'],['背部激活','1–2轮','直臂下压12次＋轻重量绳索面拉12次。'],['高位下拉递增热身','2–3组','很轻重量×15；约正式重量50%×8–10；需要时约70%×3–5。'],['第一项划船试轨迹','1组×10次','轻重量找到胸贴垫、肘向后拉的轨迹。']]},
    {title:'腿部专项热身｜约12–15分钟',steps:[['跑步机全身升温','6–8分钟','速度3.8–4.8km/h、坡度0–2%；膝盖不舒服就保持平路。'],['踝、膝、髋动态活动','每侧8–10次','扶墙踝关节前移、髋绕环、前后摆腿；全程无痛。'],['下肢激活','2轮','徒手深蹲10次＋徒手臀桥12次；膝盖跟脚尖同向。'],['哈克或倒蹬递增热身','3组','很轻重量×12–15；约正式重量50%×8；约70%×3–5。'],['腿弯举试做','1组×12次','用轻重量确认膝关节与器械转轴对齐。']]},
    {title:'肩部专项热身｜约10–12分钟',steps:[['跑步机全身升温','5分钟','速度4.0–5.0km/h、坡度0–2%。'],['肩胛与胸椎活动','每项8–10次','肩绕环、肩胛前伸后收、胸椎旋转。'],['肩袖激活','2轮','龙门架单臂外旋每侧12次＋轻重量面拉12次。'],['推肩递增热身','2–3组','很轻重量×15；约正式重量50%×8；需要时约70%×3–5。'],['侧平举试轨迹','1组×12次','用最轻档，肩前侧夹痛就换动作。']]},
    {title:'手臂专项热身｜约10分钟',steps:[['跑步机全身升温','5分钟','速度4.0–5.0km/h、坡度0–2%。'],['肩、肘、腕动态活动','每项8–10次','肩绕环、屈伸肘、转动手腕，不弹震。'],['绳索轻重量激活','1–2轮','绳索下压12次＋绳索弯举12次。'],['第一项三头递增热身','2组','很轻重量×15；约正式重量50%×8–10。'],['第一项二头试轨迹','1组×12次','轻重量保持手腕中立和上臂稳定。']]},
    {title:'恢复训练热身｜约8–10分钟',steps:[['低强度升温','5–8分钟','跑步机速度3.5–4.5km/h、坡度0%。'],['全身疼痛自检','约1分钟','活动肩、肘、腕、髋、膝、踝；记录不能无痛完成的方向。'],['无痛动态活动','每项8次','只选舒服的关节活动，不压痛点。'],['第一个动作试做','1–2组','非常轻的重量做12–15次，症状没有增加再继续。']]},
    {title:'自由训练通用热身｜约10分钟',steps:[['跑步机全身升温','5分钟','速度4.0–5.0km/h、坡度0–2%。'],['全身动态活动','每项8–10次','肩绕环、胸椎旋转、髋绕环、摆腿和徒手深蹲。'],['目标部位激活','1–2轮','上肢选外旋、面拉或直臂下压；下肢选深蹲和臀桥。'],['第一个复合动作递增热身','2–3组','很轻重量×12–15；约正式重量50%×8；需要时约70%×3–5。']]}
  ];
  const splitCooldowns=[
    '有氧结束后慢走3–5分钟；胸肌轻拉伸20–30秒×1–2，只保持轻微牵拉感。',
    '有氧结束后慢走3–5分钟；背阔肌后坐拉伸每侧20–30秒×1–2。',
    '有氧结束后平路慢走3–5分钟；股四头、臀、腿后侧和小腿各轻拉20–30秒。',
    '有氧结束后慢走3–5分钟；肩部只在无痛范围轻拉20–30秒，不压痛点。',
    '有氧结束后慢走3–5分钟；二头和三头各轻拉20–30秒×1–2。',
    '结束前轻松走3–5分钟并做无痛范围内的放松呼吸。',
    '结束前慢走3–5分钟；只拉伸当天训练部位，不弹震。'
  ];
  const corePlans=[
    [['器械卷腹',3,'12–15',['绳索卷腹','反向卷腹']],['平板支撑',3,'30–45秒',['死虫式','Pallof抗旋转']]],
    [['垂直举腿',3,'10–15',['反向卷腹','器械卷腹']],['Pallof抗旋转',3,'每侧10–12',['侧平板支撑','死虫式']]],
    [['死虫式',3,'每侧10',['鸟狗式','Pallof抗旋转']],['侧平板支撑',3,'每侧20–40秒',['平板支撑','鸟狗式']]],
    [['绳索卷腹',3,'12–15',['器械卷腹','反向卷腹']],['反向卷腹',3,'12–15',['垂直举腿','死虫式']]],
    [['垂直举腿',3,'10–15',['反向卷腹','器械卷腹']],['平板支撑',3,'30–45秒',['侧平板支撑','Pallof抗旋转']]],
    [['死虫式',2,'每侧10',['鸟狗式','Pallof抗旋转']],['鸟狗式',2,'每侧10',['死虫式','侧平板支撑']]],
    [['器械卷腹',3,'12–15',['绳索卷腹','反向卷腹']],['平板支撑',3,'30–45秒',['侧平板支撑','死虫式']]]
  ];

  Object.assign(exerciseGuides,{
    '器械卷腹':['调节座椅或胸垫，让器械转轴接近腹部弯曲位置，双脚踩稳。','呼气时用腹部把肋骨向骨盆方向卷起，停顿1秒，再慢慢还原。','不要用手臂猛拉、甩动身体或把动作变成髋部前屈。'],
    '绳索卷腹':['面对龙门架跪下，绳索放在头部两侧，髋部位置基本固定。','呼气收腹，让胸骨向骨盆靠近；腹部收紧后慢慢回到起始位。','不要只用手臂拉绳、臀部大幅后坐或腰部过度反弓。'],
    '反向卷腹':['仰卧并让腰背贴稳垫面，屈膝约90°，双手扶稳固定处。','呼气时用下腹带动骨盆轻轻卷起，膝盖向胸口靠近，再控制下放。','不要靠甩腿获得惯性，也不要让腰部突然砸回垫面。'],
    '垂直举腿':['前臂压稳支撑垫、肩膀下沉，腰背贴靠垫，双腿自然下垂。','收紧腹部并屈膝抬向胸口，骨盆轻微后卷，随后缓慢下放。','不要耸肩、摆腿或为了高度让腰部过度前弓。'],
    '平板支撑':['前臂平行放稳，肘在肩正下方，头、背、髋和脚跟尽量成一直线。','收紧腹部和臀部，保持自然呼吸，到姿势开始变形前结束。','不要塌腰、撅臀、憋气或用肩膀硬撑过长时间。'],
    '侧平板支撑':['侧卧后以前臂和脚支撑，肘在肩下；需要降低难度可用膝盖支撑。','抬起髋部并保持头、躯干和腿成直线，腹部持续收紧并呼吸。','不要让髋部下沉、身体向前旋转或让肩膀挤向耳朵。'],
    '死虫式':['仰卧，髋膝约90°，双臂伸向上方，让腰背自然贴住垫面。','呼气收腹，缓慢伸出对侧手脚，腰不离地，再回到中间换边。','不要追求手脚落得很低而导致腰部拱起，也不要动作过快。'],
    '鸟狗式':['四点跪姿，双手在肩下、膝盖在髋下，脊柱保持中立。','同时伸出对侧手脚，停顿后控制收回，骨盆始终朝向地面。','不要扭腰、抬腿过高或耸肩。'],
    'Pallof抗旋转':['龙门架调到胸口高度，侧对滑轮站稳，双手把手柄放在胸前。','收紧腹部并把手臂向前伸直，抵抗绳索把身体拉转，再缓慢收回。','不要转动肩膀和骨盆、憋气或使用无法稳定控制的重量。']
  });

  plans.splice(0,plans.length,...splitPlans);
  plans.forEach(p=>p.library=[...p.ex]);
  warmups.splice(0,warmups.length,...splitWarmups);
  cooldowns.splice(0,cooldowns.length,...splitCooldowns);
  mainPlans.splice(0,mainPlans.length,...plans.slice(0,5));
  volumeLimits.quick=[4,4,5,4,5,4,4];
  volumeLimits.standard=[7,7,7,7,7,5,5];
  volumeLimits.enhanced=[9,10,10,9,10,7,7];
  Object.assign(legacyPlanTypes,{
    '训练1：胸和三头':0,'训练1：胸和二头':0,
    '训练2：背和二头':1,'训练2：背和三头':1,
    '训练3：腿和肩':2
  });
  nextIndex=function(){const main=[...data.records].reverse().find(r=>planIndexForType(r.type)>=0);return main?(planIndexForType(main.type)+1)%5:0};
  selectedPlan=nextIndex();
  sessionGym=HUANRAN;

  function setOptions(select,items){
    if(!select)return;
    select.innerHTML=items.map(([value,label])=>`<option value="${esc(value)}">${esc(label)}</option>`).join('');
  }
  function ensureCoreStyles(){
    if($('fiveSplitCoreStyles'))return;
    const style=document.createElement('style');style.id='fiveSplitCoreStyles';
    style.textContent='.core-addon-head{margin:24px 0 12px;padding:16px;border:1px solid #cfe2d5;border-radius:16px;background:linear-gradient(135deg,#f1f8f3,#fff)}.core-addon-head h3{margin:4px 0 6px}.core-addon-head p{margin:0;color:#52645a;line-height:1.65}.core-addon-head label{display:flex;align-items:center;gap:8px;margin-top:10px;font-weight:700}.core-exercise{border-color:#bdd8c6!important}.core-exercise h3:after{content:"腹部加练";display:inline-block;margin-left:8px;padding:2px 8px;border-radius:999px;background:#e5f4e9;color:#28613c;font-size:12px;vertical-align:middle}';
    document.head.append(style);
  }
  function coreNamesForPlan(){return new Set((corePlans[selectedPlan]||corePlans[6]).flatMap(x=>[x[0],...(x[3]||[])]))}
  function bindSkipAllCore(){
    const skip=$('skipAllCore');if(!skip)return;
    skip.onchange=()=>document.querySelectorAll('#setTracker .core-exercise .skip-exercise').forEach(box=>{box.checked=skip.checked;box.dispatchEvent(new Event('change',{bubbles:true}))});
  }
  function decorateCoreTracker(){
    const tracker=$('setTracker');if(!tracker)return;
    ensureCoreStyles();
    const names=coreNamesForPlan(),cards=[...tracker.querySelectorAll('.exercise-track')].filter(card=>card.dataset.core==='true'||names.has(card.dataset.name));
    if(!cards.length)return;
    cards.forEach(card=>{card.dataset.core='true';card.classList.add('core-exercise');if(/秒/.test(card.dataset.reps||''))card.querySelectorAll('.reps').forEach(x=>x.placeholder='秒数')});
    let head=$('coreAddonHead');
    if(!head){head=document.createElement('div');head.id='coreAddonHead';head.className='core-addon-head';head.innerHTML='<p class="eyebrow">CORE ADD-ON</p><h3>腹部加练｜8–12分钟</h3><p>安排在力量训练之后、有氧之前。动作保持慢而可控，不必做到力竭；腹部明显酸痛或腰部不舒服时可以整项跳过。</p><label><input id="skipAllCore" type="checkbox">今天跳过全部腹部加练</label>';cards[0].before(head)}
    bindSkipAllCore();
  }
  function injectCoreAddon(){
    const tracker=$('setTracker'),toolbar=$('trackerTools');if(!tracker||!toolbar||$('coreAddonHead'))return;
    const head=document.createElement('div');head.id='coreAddonHead';head.className='core-addon-head';head.innerHTML='<p class="eyebrow">CORE ADD-ON</p><h3>腹部加练｜8–12分钟</h3><p>安排在力量训练之后、有氧之前。动作保持慢而可控，不必做到力竭；腹部明显酸痛或腰部不舒服时可以整项跳过。</p><label><input id="skipAllCore" type="checkbox">今天跳过全部腹部加练</label>';
    toolbar.before(head);
    for(const [name,groups,reps,alts] of (corePlans[selectedPlan]||corePlans[6])){
      const card=window.fitnessUpgrade.buildExerciseCard(name,groups,reps);card.dataset.core='true';card.classList.add('core-exercise');
      const select=card.querySelector('.alt-select');select.innerHTML=[name,...alts].map(x=>`<option value="${esc(x)}">${esc(x)}</option>`).join('')+'<option value="__custom">修改动作名称…</option>';
      card.querySelector('.alternative-note').textContent='按当天状态选择腹部动作；腰部不舒服时跳过，不强行完成。';
      if(/秒/.test(reps))card.querySelectorAll('.reps').forEach(x=>x.placeholder='秒数');
      toolbar.before(card);
    }
    window.fitnessUpgrade.enhanceTracker();decorateCoreTracker();
  }
  function forceHuanranUI(){
    sessionGym=HUANRAN;
    const hero=document.querySelector('.hero');
    if(hero){
      const title=hero.querySelector('h2'),copy=hero.querySelector('p');
      if(title)title.textContent='焕燃星五分化训练，可按当天状态自由切换';
      if(copy)copy.textContent='胸、背、腿、肩、手臂循环；每次力量训练后完成40–45分钟有氧。';
    }
    let overview=document.querySelector('.transition-plan');
    if(!overview){overview=document.createElement('section');overview.className='card panel transition-plan';document.querySelector('.today-workout')?.after(overview)}
    if(overview&&!overview.dataset.fiveSplit){
      overview.dataset.fiveSplit='true';
      overview.innerHTML='<p class="eyebrow">FIVE-DAY SPLIT</p><h2>焕燃星五分化顺序</h2><div class="visit-plan"><span><b>训练1</b> 胸部</span><span><b>训练2</b> 背部</span><span><b>训练3</b> 腿部</span><span><b>训练4</b> 肩部</span><span><b>训练5</b> 手臂</span></div><p class="guide">不绑定星期，去健身房时按推荐继续，也可以直接选择今天想练的部位。每次力量训练后安排40–45分钟跑步机或爬楼机有氧。</p>';
    }
    setOptions($('planChoice'),[
      ['0','胸部'],['1','背部'],['2','腿部'],['3','肩部'],['4','手臂（二头＋三头）'],['5','恢复训练 / 状态不好'],['6','完全自由训练 / 自己组合']
    ]);
    $('planChoice').value=String(selectedPlan);
    for(const id of ['sessionGymChoice','gym']){
      const select=$(id);if(!select)continue;
      setOptions(select,[[HUANRAN,HUANRAN]]);select.value=HUANRAN;
      if(id==='sessionGymChoice')select.disabled=true;
    }
    const equipmentGym=$('equipmentGym');
    if(equipmentGym){setOptions(equipmentGym,[[HUANRAN,HUANRAN]]);equipmentGym.value=HUANRAN;equipmentGym.disabled=true}
    setOptions($('type'),[
      ['训练1：胸','训练1：胸'],['训练2：背','训练2：背'],['训练3：腿','训练3：腿'],['训练4：肩','训练4：肩'],['训练5：手臂','训练5：手臂'],
      ['恢复训练','恢复训练'],['自由训练','自由训练'],['每日腹部','每日腹部'],['坡度快走','坡度快走'],['爬楼机','爬楼机']
    ]);
    const remaining=document.querySelector('.remaining');
    if(remaining)remaining.innerHTML='<strong id="hammerLeft">焕燃星</strong><span>固定训练门店</span>';
  }

  const previousTracker=renderTracker;
  renderTracker=function(){sessionGym=HUANRAN;previousTracker();injectCoreAddon();forceHuanranUI()};
  const previousRender=render;
  render=function(){sessionGym=HUANRAN;if($('equipmentGym'))$('equipmentGym').value=HUANRAN;previousRender();forceHuanranUI()};
  forceHuanranUI();
  window.fiveSplitCore={decorate:decorateCoreTracker};
  render();
})();
