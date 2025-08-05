import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { Product } from '../models/Product';

export const useProducts = () =>
  useQuery<Product[]>({
    queryKey: ['products'],
    queryFn: async () => (await axios.get('https://fakestoreapi.com/products')).data,
  });
