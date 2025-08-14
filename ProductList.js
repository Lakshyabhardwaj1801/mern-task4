import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../features/productsSlice';

export default function ProductList(){
  const dispatch = useDispatch();
  const { items, status, pagination } = useSelector(s => s.products);
  const [page,setPage] = useState(1);
  const [limit] = useState(5);
  const [search,setSearch] = useState('');

  useEffect(()=> { dispatch(fetchProducts({page,limit,search})); }, [dispatch,page,limit,search]);

  return (
    <div style={{padding:20}}>
      <h2>Products</h2>
      <input placeholder="Search" value={search} onChange={e=>setSearch(e.target.value)} />
      {status==='loading' ? <p>Loading...</p> : (
        <>
          <div>
            {items.map(p=>(
              <div key={p._id} style={{border:'1px solid #ddd', padding:10, margin:10}}>
                <h4>{p.name}</h4>
                <p>{p.description}</p>
                <p>₹{p.price}</p>
                {p.image && <img src={p.image} alt="" style={{maxWidth:200}}/>}
              </div>
            ))}
          </div>
          <div>
            <button onClick={()=>setPage(p=>Math.max(1,p-1))} disabled={page===1}>Prev</button>
            <span style={{margin:10}}>Page {pagination?pagination.currentPage:page} / {pagination?pagination.totalPages:'?'}</span>
            <button onClick={()=>setPage(p=>p+1)}>Next</button>
          </div>
        </>
      )}
    </div>
  );
}
