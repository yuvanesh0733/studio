
'use client';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { channels } from '@/lib/data';
import { MainLayout } from '@/components/main-layout';

export default function ChatRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    if (channels.length > 0) {
      router.replace(`/chat/${channels[0].id}`);
    }
  }, [router]);

  return (
    <MainLayout>
        <div className="flex items-center justify-center h-full text-muted-foreground">
            Loading chat...
        </div>
    </MainLayout>
  );
}
