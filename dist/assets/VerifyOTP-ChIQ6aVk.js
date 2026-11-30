import{a as F,d as V,r,j as e}from"./index-N59nFlmQ.js";import{S as d}from"./sweetalert2.esm.all-9Qm2jZ7z.js";import{j as k}from"./index-DYSCEFkJ.js";import"./iconBase-DA-vBtIN.js";const w="https://api.pidmetric.com/api",$=()=>{var b;const m=F(),o=((b=V().state)==null?void 0:b.email)||"",[i,f]=r.useState(Array(6).fill("")),l=r.useRef([]),[x,u]=r.useState(!1),[p,h]=r.useState(!1),[c,g]=r.useState(600);r.useEffect(()=>{o||m("/forgot-password")},[o,m]),r.useEffect(()=>{var t;(t=l.current[0])==null||t.focus()},[]),r.useEffect(()=>{if(c<=0)return;const t=setInterval(()=>{g(s=>s-1)},1e3);return()=>clearInterval(t)},[c]);const j=Math.floor(c/60),N=c%60,v=(t,s)=>{var a;if(!/^\d?$/.test(s))return;const n=[...i];n[t]=s,f(n),s&&t<5&&((a=l.current[t+1])==null||a.focus())},D=(t,s)=>{var n;s.key==="Backspace"&&!i[t]&&t>0&&((n=l.current[t-1])==null||n.focus())},O=t=>{var y;t.preventDefault();const s=t.clipboardData.getData("text").replace(/\D/g,"").slice(0,6);if(!s)return;const n=[...i];s.split("").forEach((T,E)=>{n[E]=T}),f(n);const a=Math.min(s.length,5);(y=l.current[a])==null||y.focus()},S=async t=>{t.preventDefault();const s=i.join("");if(s.length!==6)return d.fire({icon:"error",title:"Invalid OTP",text:"Please enter all 6 digits."});try{u(!0);const n=await fetch(`${w}/verify-otp`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:o,otp:s})}),a=await n.json();if(!n.ok)throw new Error(a.message);d.fire({icon:"success",title:"Verified",text:a.message}),m("/reset-password",{state:{email:o}})}catch(n){d.fire({icon:"error",title:"Verification Failed",text:n.message})}finally{u(!1)}},P=async()=>{try{h(!0);const t=await fetch(`${w}/forgot-password`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:o})}),s=await t.json();if(!t.ok)throw new Error(s.message);g(600),d.fire({icon:"success",title:"OTP Sent",text:s.message})}catch(t){d.fire({icon:"error",title:"Error",text:t.message})}finally{h(!1)}};return e.jsx("div",{className:"bg-[#496e93] min-h-screen flex items-center justify-center p-4 md:p-10",children:e.jsxs("div",{className:"relative flex flex-col md:flex-row w-full max-w-7xl h-auto md:h-[80vh] rounded-2xl overflow-hidden shadow-2xl",children:[e.jsxs("div",{className:"w-full md:w-2/5 bg-[#002F65] text-white flex flex-col justify-center px-8 py-10 md:px-14",children:[e.jsxs("h1",{className:"text-3xl md:text-5xl font-bold mb-6 leading-snug text-center md:text-left",children:["Verify ",e.jsx("br",{}),"OTP"]}),e.jsx("p",{className:"text-base md:text-lg opacity-90 leading-relaxed text-center md:text-left",children:"Enter the 6-digit OTP sent to your registered email address to continue."})]}),e.jsx("div",{className:`absolute md:top-1/2 md:left-2/5 top-[38%] left-1/2 transform
          -translate-x-1/2 -translate-y-1/2
          bg-white rounded-full shadow-2xl border border-gray-200
          flex items-center justify-center
          w-12 h-12 md:w-20 md:h-20`,children:e.jsx("img",{src:"/logo.png",alt:"Logo",className:"w-15 h-15 md:w-20 md:h-20 object-contain"})}),e.jsx("div",{className:"w-full md:w-3/5 bg-white flex items-center justify-center px-6 py-10 md:px-16",children:e.jsxs("div",{className:"w-full max-w-md",children:[e.jsx("h2",{className:"text-3xl md:text-4xl font-semibold text-[#01509D] mb-2 text-center",children:"OTP Verification"}),e.jsx("p",{className:"text-gray-500 text-center mb-8",children:"Enter the code sent to"}),e.jsx("p",{className:"text-center text-[#2F5D99] font-semibold mb-8 break-all",children:o}),e.jsxs("form",{onSubmit:S,className:"space-y-6",children:[e.jsxs("div",{children:[e.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-4",children:"Enter Verification Code"}),e.jsx("div",{className:"flex justify-between gap-3",onPaste:O,children:i.map((t,s)=>e.jsx("input",{ref:n=>l.current[s]=n,type:"text",inputMode:"numeric",autoComplete:"one-time-code",maxLength:1,value:t,onChange:n=>v(s,n.target.value),onKeyDown:n=>D(s,n),className:`
          w-12
          h-14
          md:w-14
          md:h-16
          rounded-xl
          border-2
          border-gray-300
          text-center
          text-2xl
          font-bold
          text-[#01509D]
          outline-none
          transition-all
          duration-200
          focus:border-[#2F5D99]
          focus:ring-4
          focus:ring-[#2F5D99]/20
          shadow-sm
        `},s))})]}),e.jsx("div",{className:"text-center",children:e.jsxs("div",{className:"inline-flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-full",children:[e.jsx("span",{className:"text-sm text-gray-500",children:"OTP expires in"}),e.jsxs("span",{className:"font-bold text-red-500",children:[j,":",N.toString().padStart(2,"0")]})]})}),e.jsx("button",{type:"submit",disabled:x,className:"w-full py-2 bg-[#2F5D99] text-white rounded-md font-semibold text-lg shadow-md hover:opacity-90 transition disabled:opacity-50",children:x?"Verifying...":"Verify OTP"}),e.jsx("button",{type:"button",disabled:c>0||p,onClick:P,className:`
      w-full
      py-3
      rounded-lg
      border
      border-[#2F5D99]
      text-[#2F5D99]
      font-semibold
      transition-all
      duration-300
      hover:bg-[#2F5D99]
      hover:text-white
      disabled:bg-gray-100
      disabled:text-gray-400
      disabled:border-gray-300
      disabled:cursor-not-allowed
  `,children:p?"Sending...":"Resend OTP"}),e.jsx("div",{className:"flex justify-center",children:e.jsxs("button",{type:"button",onClick:()=>m("/forgot-password"),className:"flex items-center gap-2 text-sm text-[#2F5D99] hover:underline",children:[e.jsx(k,{className:"text-xs"}),"Back"]})})]})]})})]})})};export{$ as default};
