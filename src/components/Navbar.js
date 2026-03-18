function Navbar({dark,setDark}){

return(
<div className="navbar">

<h2>📝 Notes App</h2>

<button onClick={()=>setDark(!dark)}>
{dark ? "Light Mode" : "Dark Mode"}
</button>

</div>
)

}

export default Navbar;