export default function BookCard({book}){
 const cover = book.cover_i
  ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
  : "https://via.placeholder.com/150x220?text=No+Cover";

 const link=`https://openlibrary.org${book.key}`;

 return(
  <div style={{
    background:"white",
    borderRadius:18,
    padding:18,
    boxShadow:"0 10px 25px rgba(0,0,0,.12)",
    textAlign:"center",
    transition:".3s"
  }}
  onMouseEnter={e=>e.currentTarget.style.transform="scale(1.05)"}
  onMouseLeave={e=>e.currentTarget.style.transform="scale(1)"}
  >

   <img src={cover} style={{width:"100%",height:220,objectFit:"cover",borderRadius:12}}/>

   <h3 style={{fontSize:17,minHeight:50}}>{book.title}</h3>
   <p style={{color:"#666",fontSize:14}}>
    {book.author_name?.[0]||"Unknown"}
   </p>

   <a href={link} target="_blank"
     style={{
       display:"inline-block",
       marginTop:12,
       padding:"8px 14px",
       background:"#4f46e5",
       color:"white",
       borderRadius:8,
       textDecoration:"none"
     }}>
     📖 Baca Buku
   </a>
  </div>
 )
}