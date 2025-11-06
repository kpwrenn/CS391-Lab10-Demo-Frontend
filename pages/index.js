import Counter from '../components/Counter';
export default function Home() {
  return (
    <main style={{fontFamily:'system-ui', padding:20}}>
      <h1>Next.js + Jest Demo</h1>
      <p>Click the button to increment. Tests verify this behavior.</p>
      <Counter initial={1} />
    </main>
  );
}
