"use client";
import { useState,useEffect } from "react";

export default function RootLayout({children}){
 const [dark,setDark]=useState(false);

 useEffect(()=>{
  document.body.style.background = dark?"#0f172a":"#f1f5f9";
 },[dark]);

 return(
  <html>
   <body style={{margin:0,fontFamily:"Segoe UI"}}>
    <header style={{
      background:dark?"#020617":"#4f46e5",
      color:"white",
      padding:20,
      textAlign:"center",
      fontSize:28,
      fontWeight:"bold"
    }}>
      📚 Perpustakaan Koding Pemula
      <button
        onClick={()=>setDark(!dark)}
        style={{marginLeft:20,padding:"6px 14px",borderRadius:8,border:"none"}}
      >
        {dark?"☀ Light":"🌙 Dark"}
      </button>
    </header>

    <main style={{maxWidth:1200,margin:"auto",padding:25}}>
      {children}
    </main>
   </body>
  </html>
 )
}