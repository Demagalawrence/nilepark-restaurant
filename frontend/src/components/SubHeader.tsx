import { ChevronLeft } from 'lucide-react';
import { ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';

interface SubHeaderProps {
  title: string;
  right?: ReactNode;
}

export default function SubHeader({ title, right }: SubHeaderProps) {
  const navigate = useNavigate();
  return (
    <header className="sticky top-0 z-40 flex items-center justify-between bg-[#FAF9F6] px-5 py-3">
      <button
        type="button"
        aria-label="Go back"
        onClick={() => navigate(-1)}
        className="flex h-10 w-10 items-center justify-center rounded-full bg-[#121212] shadow-sm"
      >
        <ChevronLeft size={22} color="#000000" />
      </button>
      <h1 className="text-lg font-bold text-[#000000]">{title}</h1>
      <div className="flex w-10 items-center justify-center">{right}</div>
    </header>
  );
}
