
'use client';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { initialJoinedChannelIds } from '@/lib/data';
import { MainLayout } from '@/components/main-layout';

export default function ChatRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    if (initialJoinedChannelIds.length > 0) {
      router.replace(`/chat/${initialJoinedChannelIds[0]}`);
    } else {
      router.replace('/explore');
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
