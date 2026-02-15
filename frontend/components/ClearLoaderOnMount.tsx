'use client';

import { useEffect } from 'react';
import { useLoading } from './LoadingProvider';

export default function ClearLoaderOnMount() {
  const { setLoading } = useLoading();

  useEffect(() => {
    setLoading(false);
  }, [setLoading]);

  return null;
}
