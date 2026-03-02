
import ArticleGrid from './components/ArticleGrid';
import './style.css';

const App = () => {
  return (
    <div className="min-h-screen bg-dark-bg">
      <main className="mx-auto max-w-7xl px-4 py-8">
        <section className="mt-12">
          <ArticleGrid />
        </section>
      </main>
    </div>
  );
};

export default App;
