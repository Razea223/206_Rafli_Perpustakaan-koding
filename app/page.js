"use client";
import {useEffect,useState} from "react";
import {fetchBooks} from "./lib/api";
import BookCard from "./components/BookCard";
import Loader from "./components/Loader";

export default function Home(){
 const [books,setBooks]=useState([]);
 const [loading,setLoading]=useState(true);
 const [query,setQuery]=useState("coding");
 const [category,setCategory]=useState("coding");

 useEffect(()=>{
  setLoading(true);
  fetchBooks(category).then(d=>{
   setBooks(d);
   setLoading(false);
  });
 },[category]);

 const searchBooks=()=> setCategory(query);

 if(loading) return <Loader/>;

 return(
  <>
   <div style={{display:"flex",gap:10,marginBottom:20,flexWrap:"wrap"}}>
    <input
     value={query}
     onChange={e=>setQuery(e.target.value)}
     placeholder="Cari buku..."
     style={{flex:1,padding:12,borderRadius:10,border:"1px solid #ccc"}}
    />
    <button onClick={searchBooks}
      style={{padding:"12px 20px",background:"#4f46e5",color:"white",border:"none",borderRadius:10}}>
      Cari
    </button>
   </div>

   <div style={{marginBottom:25,display:"flex",gap:10,flexWrap:"wrap"}}>
    {["coding","javascript","python","java","react","database"].map(cat=>(
     <button key={cat}
       onClick={()=>setCategory(cat)}
       style={{
        padding:"8px 16px",
        borderRadius:20,
        border:"none",
        cursor:"pointer",
        background:category===cat?"#4f46e5":"#e0e7ff",
        color:category===cat?"white":"#111"
       }}>
      {cat}
     </button>
    ))}
   </div>

   <div style={{
    display:"grid",
    gridTemplateColumns:"repeat(auto-fit,minmax(230px,1fr))",
    gap:20
   }}>
    {books.map((b,i)=><BookCard key={i} book={b}/>)}
   </div>
  </>
 )
}