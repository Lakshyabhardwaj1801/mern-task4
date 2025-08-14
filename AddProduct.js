import React, { useState } from 'react';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { createProduct } from '../features/productsSlice';

const API = axios.create({ baseURL: 'http://localhost:5000/api' });

export default function AddProduct(){
  const dispatch = useDispatch();
  const [form, setForm] = useState({ name:'', price:0, description:'' });
  const [file, setFile] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      let imagePath = null;
      if(file){
        const fd = new FormData();
        fd.append('image', file);
        const up = await axios.post('http://localhost:5000/api/upload', fd, { headers: { 'Content-Type': 'multipart/form-data' }});
        imagePath = up.data.imageUrl || up.data.path;
      }
      const payload = { ...form, image: imagePath };
      dispatch(createProduct(payload));
      setForm({ name:'', price:0, description:''});
      setFile(null);
      alert('Created');
    } catch (err) {
      console.error(err);
      alert('Create failed');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{padding:20}}>
      <input placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required />
      <input placeholder="Price" type="number" value={form.price} onChange={e=>setForm({...form,price:Number(e.target.value)})} required />
      <textarea placeholder="Description" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} />
      <input type="file" onChange={e=>setFile(e.target.files[0])} />
      <button type="submit">Add</button>
    </form>
  );
}
