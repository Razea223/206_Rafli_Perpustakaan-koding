export async function fetchBooks(query="coding"){
 const res = await fetch(`https://openlibrary.org/search.json?q=${query}`);
 if(!res.ok) throw new Error("API error");
 const data = await res.json();
 return data.docs.slice(0,20);
}