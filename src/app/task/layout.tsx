import PageContainer from '@/components/layout/page-container';

export default function TaskLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return <PageContainer scrollable>{children}</PageContainer>;
}
