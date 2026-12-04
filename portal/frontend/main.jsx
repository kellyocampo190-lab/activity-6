import React, {useEffect, useState} from 'react';
import {createRoot} from 'react-dom/client';
import './style.css';
function ProductList() {
    const [records,setRecords] = useState(null);
    const [error,setError] = useState('');
    useEffect(()=>{fetch('/api/products').then(r=>{if(!r.ok)throw new Error('Could not load products.');return r.json();}).then(setRecords).catch(e=>setError(e.message));},[]);
    return <><header><h1>Product View</h1><a className="button" href="/products/create">Add Product</a></header>
        {error&&<p role="alert">{error}</p>}{records&&(!records.length?<p>No products have been registered yet.</p>:
        <table><thead><tr><th>Product ID</th><th>Date created</th></tr></thead><tbody>{records.map(r=><tr key={r.id}><td>{r.id}</td><td>{r.created_at?new Date(r.created_at).toLocaleDateString('en-US'):'Date unavailable'}</td></tr>)}</tbody></table>)}</>;
}
function ProductScreen({view}) {
    if(view==='index')return <ProductList/>;
    return <><header><h1>{view==='create'?'New Product Creation':'Product Editing'}</h1></header><a href="/products">Back to Products</a></>;
}
const root = document.getElementById('course-app');
if (root) createRoot(root).render(<ProductScreen view={root.dataset.view}/>);
