body{
font-family: Arial, sans-serif;
margin:0;
background:#f4f6f9;
}

header{
background:#2ecc71;
color:white;
padding:20px;
text-align:center;
font-size:22px;
font-weight:bold;
}

.container{
max-width:1000px;
margin:auto;
padding:30px;
}

.card{
background:white;
padding:25px;
border-radius:10px;
box-shadow:0 3px 10px rgba(0,0,0,0.1);
margin-bottom:20px;
}

.menu a{
margin-right:15px;
text-decoration:none;
color:#2ecc71;
font-weight:bold;
}

.menu a:hover{
text-decoration:underline;
}

button{
border:none;
padding:10px 15px;
border-radius:5px;
cursor:pointer;
font-weight:bold;
}

.add-btn{
background:#2ecc71;
color:white;
}

.delete-btn{
background:#e74c3c;
color:white;
}

.back-btn{
background:#3498db;
color:white;
padding:8px 15px;
text-decoration:none;
border-radius:5px;
display:inline-block;
margin-bottom:20px;
}

input,select{
width:100%;
padding:10px;
margin-top:5px;
margin-bottom:15px;
border:1px solid #ccc;
border-radius:5px;
}

table{
width:100%;
border-collapse:collapse;
}

th,td{
border:1px solid #ddd;
padding:10px;
text-align:center;
}

th{
background:#2ecc71;
color:white;
}

.summary{
display:grid;
grid-template-columns:repeat(auto-fit,minmax(200px,1fr));
gap:15px;
}

.summary-box{
background:#ecf0f1;
padding:20px;
border-radius:8px;
text-align:center;
}

.summary-box h2{
margin:0;
color:#2ecc71;
}

.logout{
background:#e74c3c;
color:white;
margin-top:10px;
}