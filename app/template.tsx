import { Motion } from '@/components/Motion';

export default function Template({ children }: { children: React.ReactNode }) {
  return <Motion>{children}</Motion>;
}
