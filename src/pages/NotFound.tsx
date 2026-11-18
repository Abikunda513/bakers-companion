import { Link } from 'react-router';
import { CakeSlice } from 'lucide-react';
import { EmptyState, buttonClass } from '../components/ui';

export default function NotFound() {
  return (
    <EmptyState icon={<CakeSlice className="size-12" />} title="That page didn’t rise">
      <p className="mb-4">We couldn’t find what you were looking for.</p>
      <Link to="/" className={buttonClass('primary', 'md')}>
        Back to all cakes
      </Link>
    </EmptyState>
  );
}
