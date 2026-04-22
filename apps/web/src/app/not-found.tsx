import Link from 'next/link';
import { Home, BookOpen } from 'lucide-react';
import { Heading, Body, Label, SectionLabel } from '@/components/ui/Typography';
import { Button } from '@/components/ui/Button';
import { SplitPanel, ContentSection } from '@/components/layout/layouts';

export default function NotFound() {
  const LeftContent = (
    <div className="flex h-full flex-col justify-center p-12 lg:p-20">
      <SectionLabel className="mb-4 block !text-[var(--color-gold-400)]">ERROR 404</SectionLabel>
      <Heading level={1} display className="mb-6 leading-tight">
        Page Not<br/>Found
      </Heading>
      <Body size="lg" className="mb-8 max-w-md">
        It seems the resource you are looking for has been misplaced in our digital archives. Like a book returned to the wrong shelf, this path leads to an empty space.
      </Body>
      <Label className="mb-10 text-[var(--text-muted)] lowercase tracking-normal">Status Code: ARCHIVE_MISMATCH_ERR</Label>
      
      <div className="flex flex-wrap items-center gap-4">
        <Link href="/">
          <Button iconLeft={<Home size={18} />}>Return Home</Button>
        </Link>
        <Link href="/courses">
          <Button variant="outlined" iconLeft={<BookOpen size={18} />}>View Course Catalog</Button>
        </Link>
      </div>
    </div>
  );

  const RightContent = (
    <div className="flex h-full items-center justify-center bg-[var(--color-navy-50)] p-12 dark:bg-[var(--color-navy-800)] relative overflow-hidden">
      {/* Decorative Book Representation */}
      <div className="relative z-10 w-64 h-80 rounded-r-2xl rounded-l-md shadow-2xl transform rotate-12 transition-transform hover:rotate-6 bg-gradient-to-r from-[var(--color-brown-600)] to-[var(--color-brown-500)] flex items-center justify-center border-l-8 border-yellow-900 border-opacity-40">
        <div className="absolute top-4 right-[-30px] transform rotate-[15deg]">
          <div className="bg-[var(--color-navy-950)] text-white text-xs font-bold uppercase tracking-widest py-2 px-6 rounded shadow-lg transform -rotate-12 italic">
            Missing Asset
          </div>
        </div>
        <div className="text-center px-4 space-y-4">
          <SectionLabel className="!text-[var(--color-gold-400)]">404 ERROR</SectionLabel>
          <div className="w-12 h-12 mx-auto rounded-full bg-[var(--color-gold-400)]/20 flex items-center justify-center">
            <div className="w-8 h-8 rounded-full border-2 border-[var(--color-gold-400)] flex items-center justify-center text-[var(--color-gold-400)] font-bold">!</div>
          </div>
          <Heading level={3} className="!text-white !font-black uppercase tracking-widest">
            The Missing<br/>Volume
          </Heading>
        </div>
        <div className="absolute bottom-4 right-[-40px] transform -rotate-[10deg]">
          <div className="bg-[var(--color-gold-400)] text-[var(--color-navy-950)] text-xs font-bold uppercase tracking-wider py-2 px-6 rounded shadow-lg italic">
            Location: Unknown
          </div>
        </div>
      </div>
      
      {/* Abstract background shapes */}
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-[var(--color-gold-400)]/5 rounded-full blur-3xl" />
      <div className="absolute top-0 left-0 w-64 h-64 bg-[var(--color-navy-400)]/10 rounded-full blur-3xl" />
    </div>
  );

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] flex items-center justify-center p-4 py-12">
      <ContentSection maxWidth="xl">
        <SplitPanel 
          left={LeftContent} 
          right={RightContent} 
          leftWidth="55%" 
          className="min-h-[600px]"
        />
      </ContentSection>
    </div>
  );
}
