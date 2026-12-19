import Sidebar from './Sidebar';

interface LayoutProps {
  children: React.ReactNode;
  header?: React.ReactNode;
  prose?: boolean;
}

export default function Layout({ children, header, prose = true }: LayoutProps) {
  return (
    <div className="mx-auto max-w-[1080px] px-5 pb-16 sm:px-8 sm:pb-20">
      {header}
      <div className="grid gap-8 pt-6 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-16 lg:pt-10">
        <Sidebar />
        <main className="min-w-0 lg:max-w-[72ch]">
          {prose ? <div className="prose max-w-none">{children}</div> : children}
        </main>
      </div>
    </div>
  );
}
