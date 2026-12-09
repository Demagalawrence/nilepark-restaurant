import { useNavigate } from 'react-router-dom';

export default function NotFound() {
  const navigate = useNavigate();
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#FAF9F6] px-6">
      <h1 className="text-6xl font-bold text-[#000000]">404</h1>
      <h2 className="mt-4 text-2xl font-bold text-[#000000]">Page Not Found</h2>
      <p className="mt-2 text-base text-[#666666]">The page you are looking for does not exist.</p>
      <button
        type="button"
        onClick={() => navigate('/home')}
        className="mt-8 rounded-2xl bg-[#63A355] px-8 py-3.5 text-base font-semibold text-white"
      >
        Back to Home
      </button>
    </div>
  );
}
