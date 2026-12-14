'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const initialProducts = [
  // 1. FLORIST (4 Sub-Kategori dari Folder Drive)
  { 
    id: 'FL-001', 
    category: 'florist', 
    sub: 'Fresh Flower Bouquet', 
    name: 'Moyo Rose Fresh Bouquet', 
    price: 150000, 
    desc: 'Buket bunga mawar segar pilihan dipadu dedaunan estetik.', 
    img: '/florist.jpg' 
  },
  { 
    id: 'FL-002', 
    category: 'florist', 
    sub: 'Buket Artificial', 
    name: 'Buket Mawar Artificial Premium', 
    price: 125000, 
    desc: 'Buket bunga tiruan awet tahan lama dengan balutan pita satin.', 
    img: '/florist.jpg' 
  },
  { 
    id: '
