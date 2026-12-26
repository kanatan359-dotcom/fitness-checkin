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
    '臀桥':['仰卧屈膝，双脚与髋同宽，脚掌踩稳。','呼气收臀，抬髋至肩、髋、膝大致成一直线，停顿后缓慢下放。','避免用腰后仰顶高或膝盖内扣。'],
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
  // 保留 0–6 的编号，兼容旧训练草稿。
  for(const [title,base] of [['腿前',2],['上半身',6],['腿后',2],['休息',6]]){
    const plan={title,type:title,ex:[],library:[],cardio:plans[base].cardio};
    plans.push(plan);
    if(title!=='休息')mainPlans.push(plan);
    warmups.push(warmups[base]);
    cooldowns.push(cooldowns[base]);
  }
  const week=[1,10,7,8,11,9,0];
  const weekday=()=> (new Date().getDay()+6)%7;
  const now=new Date();
  const alternate=Math.floor(Date.UTC(now.getFullYear(),now.getMonth(),now.getDate()-weekday())/604800000)%2===1;
  const chest=['上斜哑铃卧推|3||上斜推胸机','平板史密斯卧推|2||平板推胸机'];
  const back=['宽握高位下拉|3||分动式高位下拉','宽距正手水平划船|2||Flex胸托划船'];
  function schedule(id,title,prep,rows,minutes){
    const p=plans[id]??={type:title};
    p.title=title;
    if(id===7||id===9)p.cardio=plans[2].cardio;
    for(const limits of Object.values(volumeLimits))limits[id]=rows.length;
    p.library=rows.map(row=>{
      const [name,n,reps,alts,tip,warm]=row.split('|');
      return [name,+n+(+warm||0),reps||'自定',alts?alts.split('、'):[],tip,+warm||0];
    });
    p.ex=p.library;
    warmups[id]={title:title+' · 准备',steps:prep.map(x=>[x,'', '在舒适范围内完成，保留余力。'])};
    if(minutes){
      p.cardio='跑步机轻松走 '+minutes+' 分钟，坡度 0–2%，速度按体感调整。';
      cooldowns[id]='全身轻柔拉伸，不强压。';
    }
    corePlans[id]=id===8?[['侧平板支撑',4,'每侧自定秒数',['Pallof抗旋转']]]:
      [['高位下拉窄握卷腹',4,'12–15',['反向山羊挺身','器械仰卧抬腿','仰卧板抬腿','悬挂举腿']]];
  }
  schedule(9,'腿后 · 腘绳肌',['左侧激活','动态拉伸与行走弓步 5–10 分钟','反向蝴蝶机','器械侧平举 · 上半程'],[
    '坐姿腿弯举机|4|8–12||调稳座椅，控制回程|2',
    '哈克深蹲机|3|6–10|史密斯深蹲、深蹲架深蹲|肩宽高脚位，脚尖自然外展，可补哈克分腿蹲',
    '臀桥|2||徒手臀桥、哑铃臀桥|共 2–3 组，按状态加一组。收臀抬髋，顶端停顿，缓慢下放',
    '器械分腿蹲|2||保加利亚分腿蹲|左侧先做，最多两组',
    '臀外展机|3|||保持骨盆稳定'
  ]);
  schedule(0,'胸＋二头',['上身动态拉伸、猫牛式','肩胛活动、左侧肱骨位置检查','肩胛悬挂或肩胛引体'],[
    '肩伸位坐姿绳索弯举|3|12||上臂略在身后，匀速发力',
    '肩屈位器械弯举|3|10|肩屈位绳索弯举|固定上臂，保持支撑稳定',
    '史密斯平板卧推|3|11 / 9 / 7|平板推胸机、杠铃卧推|核心稳定，保持呼吸|2',
    '上斜史密斯卧推|3||上斜推胸机、上斜哑铃卧推|器械被占用时直接替换|1',
    '绳索夹胸|3|12|蝴蝶机夹胸',
    '坐姿侧平举机|4|10–15|哑铃侧平举|微前倾，收肋，慢速控制上半程，可短暂停顿',
    '带内收角器械平推|3|12|平板推胸机|稳定控制全程',
    '双杠臂屈伸|3|15|下斜推胸机|动作变形前结束'
  ]);
  schedule(1,'背＋三头',['背部动态拉伸、猫牛式、肩胛活动','仰卧哑铃上提或直臂下压','肩胛主导的轻量实力推'],[
    '单臂高位下拉|3|8–12|对握高位下拉、反手高位下拉|稳定骨盆，控制节奏|2',
    '胸托T杠划船|3|10|Flex胸托划船|核心收紧，脊柱中立',
    '单臂器械划船|3|10|单臂绳索划船|肘向后下，躯干不旋转或侧弯',
    '双手坐姿划船|3|10||开肘，控制伸展和收紧',
    '阔角度器械拉背|3|12|大剪刀高位下拉|全程保持张力',
    '山羊挺身|3|15||躯干抬至与腿成直线',
    '单臂肩伸位绳索臂屈伸|3|||上臂靠后，控制伸肘',
    '双臂过头绳索臂屈伸|3|||保持上臂稳定'
  ]);
  schedule(7,'腿前 · 股四头肌',['左侧激活、动态拉伸','核心激活','膝关节轻量热身'],[
    '手臂训练（自选）|5||绳索弯举、绳索下压|合计五组',
    '腿屈伸机|4|12–15||匀速控制离心，可短暂停顿',
    '臀内收机|4|||控制打开幅度',
    '史密斯深蹲|5||深蹲架深蹲|中位站姿，深度以动作稳定为准',
    '45度倒蹬机|4|10|哈克深蹲机|中等站距，匀速推起，不锁膝',
    '坐姿侧平举机|3|12–15|哑铃侧平举|第一轮，控制全程',
    '哑铃侧平举|3|12–15|坐姿侧平举机|第二轮，手背相对',
    '器械臀推机|4|12–15||中等站距，微收下巴，核心稳定'
  ]);
  schedule(8,'全身上肢',['上身动态活动','肩胛激活、首项轻量试做'],[
    ...alternate?[...back,...chest]:[...chest,...back],
    alternate?'杠铃推肩|3||实力推、插片式推肩机|隔周肩推变式':'实力推|3||杠铃推肩、插片式推肩机',
    '哑铃侧平举|3||坐姿侧平举机、Y举','绳索面拉|3','哑铃前平举|2',
    '器械弯举|3||牧师凳弯举机|与过头臂屈伸交替完成','绳索过顶臂屈伸|3'
  ]);
  schedule(10,'主动恢复',['全身动态活动'],[],30);
  schedule(11,'备餐休息日',['全身舒展'],[],40);
  exerciseGuides['高位下拉窄握卷腹']=exerciseGuides['绳索卷腹'];
  exerciseGuides['反向山羊挺身']=['躯干支撑稳定。','腹部等长收紧，缓慢抬腿至躯干延长线。','不甩腿或过伸腰部。'];
  nextIndex=()=>week[weekday()];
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
    if(!head){head=document.createElement('div');head.id='coreAddonHead';head.className='core-addon-head';head.innerHTML='<p class="eyebrow">CORE ADD-ON</p><h3>腹部训练 · 按状态选择</h3><p>安排在力量训练之后、有氧之前。动作保持慢而可控，不必做到力竭；腹部明显酸痛或腰部不舒服时可以整项跳过。</p><label><input id="skipAllCore" type="checkbox">今天跳过全部腹部加练</label>';cards[0].before(head)}
    bindSkipAllCore();
  }
  function injectCoreAddon(){
    const tracker=$('setTracker'),toolbar=$('trackerTools');if(!tracker||!toolbar||$('coreAddonHead'))return;
    const head=document.createElement('div');head.id='coreAddonHead';head.className='core-addon-head';head.innerHTML='<p class="eyebrow">CORE ADD-ON</p><h3>腹部训练 · 按状态选择</h3><p>安排在力量训练之后、有氧之前。动作保持慢而可控，不必做到力竭；腹部明显酸痛或腰部不舒服时可以整项跳过。</p><label><input id="skipAllCore" type="checkbox">今天跳过全部腹部加练</label>';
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
      if(title)title.textContent='周'+'一二三四五六日'[weekday()]+' · '+plans[nextIndex()].title;
      if(copy)copy.textContent='周一背 · 周二休息 · 周三腿前 · 周四上半身 · 周五休息 · 周六腿后 · 周日胸';
    }
    let overview=document.querySelector('.transition-plan');
    if(!overview){overview=document.createElement('section');overview.className='card panel transition-plan';document.querySelector('.today-workout')?.after(overview)}
    if(overview&&!overview.dataset.fiveSplit){
      overview.dataset.fiveSplit='true';
      overview.innerHTML='<h2>焕燃星 · 每周安排</h2><div class="visit-plan">'+week.map((id,i)=>'<span><b>周'+'一二三四五六日'[i]+'</b> '+plans[id].title+'</span>').join('')+'</div>';
    }
    setOptions($('planChoice'),[
      ['1','周一 · 背＋三头'],['10','周二 · 主动恢复'],['7','周三 · 腿前'],['8','周四 · 上半身'],['11','周五 · 备餐休息'],['9','周六 · 腿后'],['0','周日 · 胸'],['2','备选 · 腿部'],['3','备选 · 肩部'],['4','备选 · 手臂'],['5','恢复训练'],['6','自由训练']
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
      ['主动恢复','主动恢复'],['备餐休息日','备餐休息日'],['腿前','腿前'],['上半身','上半身'],['腿后','腿后'],
      ['训练1：胸','训练1：胸'],['训练2：背','训练2：背'],['训练3：腿','训练3：腿'],['训练4：肩','训练4：肩'],['训练5：手臂','训练5：手臂'],
      ['恢复训练','恢复训练'],['自由训练','自由训练'],['每日腹部','每日腹部'],['坡度快走','坡度快走'],['爬楼机','爬楼机']
    ]);
    $('type').value=plans[selectedPlan].type;
    const remaining=document.querySelector('.remaining');
    if(remaining)remaining.innerHTML='<strong id="hammerLeft">焕燃星</strong><span>固定训练门店</span>';
  }

  const photos=new Map();
  for(const row of `One_Arm_Lat_Pulldown 单臂高位下拉
V-Bar_Pulldown 对握高位下拉
Underhand_Cable_Pulldowns 反手高位下拉
Lying_T-Bar_Row 胸托T杠划船 Flex胸托划船
Leverage_Iso_Row 单臂器械划船 分动式划船
Seated_One-arm_Cable_Pulley_Rows 单臂绳索划船
Seated_Cable_Rows 双手坐姿划船 宽距正手水平划船
Leverage_High_Row 阔角度器械拉背 大剪刀高位下拉 分动式高位下拉
Hyperextensions_Back_Extensions 山羊挺身
Cable_One_Arm_Tricep_Extension 单臂肩伸位绳索臂屈伸
Cable_Rope_Overhead_Triceps_Extension 双臂过头绳索臂屈伸 绳索过顶臂屈伸
Standing_Biceps_Cable_Curl 绳索弯举 手臂训练
Triceps_Pushdown 绳索下压
Leg_Extensions 腿屈伸机
Thigh_Adductor 臀内收机
Smith_Machine_Squat 史密斯深蹲
Barbell_Squat 深蹲架深蹲
Leg_Press 45度倒蹬机
Hack_Squat 哈克深蹲机
Seated_Side_Lateral_Raise 坐姿侧平举机 上半程器械侧平举
Side_Lateral_Raise 哑铃侧平举
Barbell_Hip_Thrust 器械臀推机
Incline_Dumbbell_Press 上斜哑铃卧推
Leverage_Incline_Chest_Press 上斜推胸机
Smith_Machine_Bench_Press 平板史密斯卧推 史密斯平板卧推
Machine_Bench_Press 平板推胸机 带内收角器械平推
Wide-Grip_Lat_Pulldown 宽握高位下拉
Standing_Military_Press 实力推 杠铃推肩
Machine_Shoulder_Military_Press 插片式推肩机
Face_Pull 绳索面拉
Front_Dumbbell_Raise 哑铃前平举
Machine_Bicep_Curl 器械弯举
Machine_Preacher_Curls 肩屈位器械弯举 牧师凳弯举机
Seated_Leg_Curl 坐姿腿弯举机
Butt_Lift_Bridge 臀桥 徒手臀桥 哑铃臀桥
Smith_Single-Leg_Split_Squat 器械分腿蹲 保加利亚分腿蹲
Thigh_Abductor 臀外展机
Incline_Dumbbell_Curl 肩伸位坐姿绳索弯举
Cable_Preacher_Curl 肩屈位绳索弯举
Barbell_Bench_Press_-_Medium_Grip 杠铃卧推
Smith_Machine_Incline_Bench_Press 上斜史密斯卧推
Cable_Crossover 绳索夹胸
Butterfly 蝴蝶机夹胸
Dips_-_Chest_Version 双杠臂屈伸
Leverage_Decline_Chest_Press 下斜推胸机
Side_Bridge 侧平板支撑
Pallof_Press Pallof抗旋转
Cable_Crunch 高位下拉窄握卷腹
Reverse_Hyperextension 反向山羊挺身
Flat_Bench_Lying_Leg_Raise 器械仰卧抬腿 仰卧板抬腿
Hanging_Leg_Raise 悬挂举腿
Reverse_Machine_Flyes 反向蝴蝶机
Bodyweight_Walking_Lunge 行走弓步
Cat_Stretch 猫牛式
Scapular_Pull-Up 肩胛引体
Straight-Arm_Pulldown 直臂下压
Bent-Arm_Dumbbell_Pullover 仰卧哑铃上提`.split('\n')){
    const [id,...names]=row.split(' ');
    for(const name of names)photos.set(name,id);
  }
  photos.set('Y举','Dumbbell_Scaption');
  const variants={
    Y举:'哑铃肩胛面上举，仅参考斜前方抬臂方向',
    Flex胸托划船:'胸托 T 杠',双手坐姿划船:'绳索划船，计划用开肘握法',宽距正手水平划船:'坐姿绳索划船，握距不同',
    大剪刀高位下拉:'高位拉背机',分动式高位下拉:'高位拉背机',阔角度器械拉背:'高位拉背机',
    单臂肩伸位绳索臂屈伸:'单臂绳索下压，上臂角度不同',手臂训练:'绳索弯举示例，可换动作',
    坐姿侧平举机:'坐姿哑铃侧平举',上半程器械侧平举:'坐姿哑铃全程示范，本项仅做上半程',
    器械臀推机:'杠铃臀推',带内收角器械平推:'器械胸推',哑铃臀桥:'徒手臀桥',
    器械分腿蹲:'史密斯分腿蹲',保加利亚分腿蹲:'史密斯分腿蹲',肩伸位坐姿绳索弯举:'上斜哑铃弯举，仅参考上臂位置',
    肩屈位器械弯举:'牧师凳器械弯举',高位下拉窄握卷腹:'跪姿绳索卷腹',器械仰卧抬腿:'平凳仰卧抬腿',仰卧板抬腿:'平凳仰卧抬腿',
    猫牛式:'猫式伸展'
  };
  function photoPair(name){
    const key=normalizedName(name),id=photos.get(key);
    if(!id)return '';
    const label=Object.hasOwn(variants,key)?'相近动作参考 · '+variants[key]:esc(key);
    return `<figure style="margin:12px 0"><figcaption>${label} · 点图放大</figcaption>
      <div style="display:flex;gap:6px">${['起始','结束'].map((phase,i)=>{
        const url='assets/poses/'+id+'-'+i+'.jpg';
        return `<a style="flex:1;min-width:0;text-align:center" href="${url}" target="_blank" rel="noopener"><img loading="lazy" style="display:block;width:100%;height:auto;border-radius:10px" src="${url}" alt="${esc(key)} · ${phase}">${phase}</a>`;
      }).join('')}</div></figure>`;
  }
  const technique=guideHtml;
  guideHtml=name=>photoPair(name)+technique(name);
  const prepare=renderWarmup;
  renderWarmup=function(){
    prepare();
    const steps=$('warmupTracker').textContent;
    const pictures=['猫牛式','肩胛引体','行走弓步','反向蝴蝶机','上半程器械侧平举','直臂下压','仰卧哑铃上提','实力推'].filter(x=>steps.includes(x));
    if(pictures.length)$('warmupTracker').insertAdjacentHTML('beforeend','<details><summary>查看热身动作照片</summary>'+pictures.map(photoPair).join('')+'</details>');
  };
  $('postCardio').after(Object.assign(document.createElement('small'),{innerHTML:'示范照片来自 <a href="https://github.com/yuhonas/free-exercise-db">Free Exercise DB</a> · 器械型号以现场为准'}));
  const previousTracker=renderTracker;
  renderTracker=function(){
    sessionGym=HUANRAN;
    previousTracker();
    const current=plans[selectedPlan];
    $('postCardio').innerHTML=`<b>有氧 · 可选</b>
      <p>时间不够可以缩短或跳过，不影响本次训练打卡。</p>
      <label>本次有氧<select id="cardioResult"><option>跳过</option><option>已完成</option></select></label>
      <details><summary>查看参考时长、速度和坡度</summary>${esc(current.cardio)}</details>
      <div class="cooldown-note"><b>训练后放松</b><br>${esc(cooldowns[selectedPlan].replace('有氧结束后','训练结束后'))}</div>`;
    injectCoreAddon();
    if(week.includes(selectedPlan)){
      const p=plans[selectedPlan];
      $('nextMeta').textContent='今日安排 · '+plans[nextIndex()].title+' ｜ '+HUANRAN+' ｜ 重量按实际填写';
      $('coreAddonHead').querySelector('h3').textContent=(selectedPlan===8?'侧腹':'腹部')+' · 共 4 组';
      document.querySelectorAll('.exercise-track:not(.core-exercise)').forEach((card,i)=>{
        const [name,n,reps,,tip,warm]=p.ex[i];
        card.querySelectorAll('.set-type').forEach((box,j)=>{if(j<warm)box.value=box.dataset.initial='warmup'});
        card.querySelector('.alternative-note').textContent=(warm?warm+' 组热身 ＋ ':'')+(n-warm)+' 组 × '+reps+' · '+(tip||'保持动作稳定');
        if(name==='器械弯举'){card.querySelector('.superset-next').defaultChecked=true;card.querySelector('.superset-next').checked=true;card.dataset.superset='true';card.classList.add('is-superset')}
      });
    }
    $('sessionVolumeChoice').closest('label').hidden=week.includes(selectedPlan);
    forceHuanranUI();
  };
  const previousRender=render;
  render=function(){sessionGym=HUANRAN;if($('equipmentGym'))$('equipmentGym').value=HUANRAN;previousRender();forceHuanranUI()};
  forceHuanranUI();
  window.fiveSplitCore={decorate:decorateCoreTracker};
  render();
})();
