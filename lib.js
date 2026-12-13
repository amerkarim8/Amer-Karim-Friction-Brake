(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.BrakeLab=factory();}(typeof self!=='undefined'?self:this,function(){
'use strict';
function num(raw,label){const s=String(raw).trim().replace(/[\u0660-\u0669]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[\u06f0-\u06f9]/g,c=>String(c.charCodeAt(0)-1776)).replace(/[\u066b\u060c]/g,'.').replace(/[\u2212\u2013]/g,'-');if(!/^[+-]?\d+(\.\d+)?$/.test(s))throw Error('اكتب '+label+' رقمًا.');return +s;}
function fmt(x){if(x===0)return '0';const a=Math.abs(x);if(a>=1e7||a<1e-4)return x.toExponential(4).replace(/^-/,'−');let s=x.toPrecision(6);if(s.indexOf('e')>=0)s=x.toFixed(10);s=s.replace(/(\.\d*?)0+$/,'$1').replace(/\.$/,'');return s.replace(/^-/,'−');}
function positive(raw,label){const v=num(raw,label);if(v<=0)throw Error(label+' يجب أن يكون أكبر من صفر.');return v;}
function friction(raw){const v=num(raw,'معامل الاحتكاك');if(v<=0)throw Error('معامل الاحتكاك يجب أن يكون أكبر من صفر.');if(v>1)throw Error('معامل الاحتكاك لا يزيد على 1.');return v;}
function torque(muRaw,forceRaw,radiusRaw){
  const mu=friction(muRaw),P=positive(forceRaw,'قوة الضغط على الحذاء (N)'),r=positive(radiusRaw,'نصف قطر الأسطوانة (mm)');
  const f=mu*P;
  return {mu,force:P,radius:r/1000,friction:f,torque:f*(r/1000)};
}
function power(torqueRaw,rpmRaw){
  const T=positive(torqueRaw,'عزم الفرملة (N·m)'),N=positive(rpmRaw,'سرعة الدوران (rpm)');
  const omega=2*Math.PI*N/60;
  return {torque:T,rpm:N,omega,watts:T*omega,kilowatts:T*omega/1000};
}
function stopping(torqueRaw,rpmRaw,massRaw,gyrationRaw){
  const T=positive(torqueRaw,'عزم الفرملة (N·m)'),N=positive(rpmRaw,'سرعة الدوران (rpm)'),m=positive(massRaw,'كتلة الجسم الدوار (kg)'),k=positive(gyrationRaw,'نصف قطر الدوران (m)');
  const omega=2*Math.PI*N/60;
  const inertia=m*k*k;
  const seconds=inertia*omega/T;
  return {inertia,seconds,turns:omega*seconds/(4*Math.PI),energy:0.5*inertia*omega*omega};
}
return {torque,power,stopping,fmt};
}));