'use strict';
// v1.9 win-hearts pack. Source: content-source/hearts/*.json, built by tools/assemble_hearts.py.
Object.assign(groupNames,{"warm": "Make people feel liked", "friend": "From acquaintance to friend", "keep": "Keep friendships warm", "pinoy": "Suki, kapitbahay & kanto", "kin": "Win over the family", "trust": "Loyal staff, suki clients", "tribe": "Find your people", "deep": "Go deeper, stay liked"});
for(const s of []){
 const [a,b]=s.branches,first=a.lines,second=b.lines;
 const lead=ls=>ls.find(([w])=>w==='You')[1];
 const open=lead(first),alt=lead(second);
 window.dialogues[s.id]=[[a.label,first],[b.label,second]];
 window.missteps[s.id]={bad:s.bad,why:s.why,repair:s.repair};
 window.scenes.push({id:s.id,category:s.category,icon:s.icon,name:s.name,caption:s.caption,open,variants:alt===open?[]:[alt],tip:s.heart,convo:first,text:s.text?open:'',cue:s.caption,choices:[[open,a.label],[alt,b.label]],exit:s.exit});
}
