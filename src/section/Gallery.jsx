import React, { useState, useEffect } from 'react';
import axios from 'axios';
import GalleryCard from '../components/GalleryCard';

const Gallery = () => {
  const [myArr, setMyArr] = useState([]);

  const getData = async () => {
    try {
      const response = await axios.get('https://fakestoreapi.com/products');
      setMyArr(response.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
      {myArr.map((item) => (
        <GalleryCard
          key={item.id}
          image={item.image}
          title={item.title}
          price={item.price}
        />
      ))}
    </div>
  );
};

export default Gallery;
